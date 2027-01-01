const fs = require('node:fs');
const path = require('node:path');

const PLUGIN_ID = '@capawesome/cordova-live-update';
/** ALWAYS keep this equal to the product name in `Package.swift`. */
const PRODUCT_NAME = 'CapawesomeCordovaLiveUpdate';

const createProductReference = productName =>
  `.product(name: "${productName}", package: "${PLUGIN_ID}")`;

const replaceInFile = (filePath, { from, to }) => {
  const content = fs.readFileSync(filePath, 'utf8');
  fs.writeFileSync(filePath, content.replace(from, to));
};

/**
 * Workaround for `cordova-ios`, which uses the plugin ID as the Swift product name. Since Xcode 27.3, a product name
 * must not contain a slash.
 */
module.exports = ({ hook, opts }) => {
  const packagePath = path.join(
    opts.projectRoot,
    'platforms/ios/packages/cordova-ios-plugins/Package.swift',
  );
  // cordova-ios 7 has no Swift packages.
  if (!fs.existsSync(packagePath)) {
    return;
  }
  const generatedReference = createProductReference(PLUGIN_ID);
  const validReference = createProductReference(PRODUCT_NAME);
  // cordova-ios only removes the exact lines that it wrote, so the uninstall needs the generated reference back.
  const [from, to] =
    hook === 'before_plugin_uninstall'
      ? [validReference, generatedReference]
      : [generatedReference, validReference];
  replaceInFile(packagePath, { from, to });
};
