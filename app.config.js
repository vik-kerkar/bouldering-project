module.exports = ({ config }) => ({
  ...config,
  plugins: [
    ...(config.plugins ?? []),
    // Mods run in reverse order: this must be listed before react-native-maps
    // so it rewrites the init block after react-native-maps generates it.
    "./plugins/withPodsDeploymentTarget.mjs",
    "./plugins/withGoogleMapsInfoPlist.mjs",
    [
      "react-native-maps",
      {
        iosGoogleMapsApiKey: process.env.GOOGLE_MAPS_IOS_API_KEY,
        androidGoogleMapsApiKey:
          process.env.EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_API_KEY,
      },
    ],
  ],
});
