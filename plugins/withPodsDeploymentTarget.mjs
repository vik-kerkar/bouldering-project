import { withPodfile } from "@expo/config-plugins";
import { mergeContents } from "@expo/config-plugins/build/utils/generateCode.js";

// Xcode 27 rejects pods (e.g. resource bundle targets) whose deployment target
// is below 15.0, so raise every pod target to the app's deployment target.
const POST_INSTALL = `    min_ios = podfile_properties['ios.deploymentTarget'] || '15.1'
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |build_config|
        if build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f < min_ios.to_f
          build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = min_ios
        end
      end
    end`;

export default function withPodsDeploymentTarget(config) {
  return withPodfile(config, (config) => {
    config.modResults.contents = mergeContents({
      tag: "pods-deployment-target",
      src: config.modResults.contents,
      newSrc: POST_INSTALL,
      anchor: /post_install do \|installer\|/,
      offset: 1,
      comment: "#",
    }).contents;
    return config;
  });
}
