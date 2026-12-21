const { withFinalizedMod } = require('@expo/config-plugins');
const fs = require('fs');
const os = require('os');
const path = require('path');

function findAndroidSdk() {
  const candidates = [
    process.env.ANDROID_HOME,
    process.env.ANDROID_SDK_ROOT,
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk'),
    path.join(os.homedir(), 'AppData', 'Local', 'Android', 'Sdk'),
    path.join(os.homedir(), 'Library', 'Android', 'sdk'),
    path.join(os.homedir(), 'Android', 'Sdk'),
  ];

  return candidates.find((candidate) => candidate && fs.existsSync(candidate));
}

function toPropertiesPath(sdkPath) {
  return sdkPath.replace(/\\/g, '\\\\').replace(/:/g, '\\:');
}

module.exports = function withAndroidSdkLocation(config) {
  return withFinalizedMod(config, [
    'android',
    async (config) => {
      const propertiesFile = path.join(config.modRequest.platformProjectRoot, 'local.properties');
      if (fs.existsSync(propertiesFile)) {
        return config;
      }

      const sdkPath = findAndroidSdk();
      if (sdkPath) {
        fs.writeFileSync(propertiesFile, `sdk.dir=${toPropertiesPath(sdkPath)}\n`);
      }

      return config;
    },
  ]);
};
