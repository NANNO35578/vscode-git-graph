const fs = require('fs');
const path = require('path');

const packageJsonPath = path.join(__dirname, '..', 'package.json');
const content = fs.readFileSync(packageJsonPath, 'utf8');

const match = content.match(/^(\s*)"version":\s*"(.+)-version\.(\d+)"/m);
if (match === null) {
	console.error('bump-version: no "-version.N" version found in package.json');
	process.exit(1);
}

const nextVersion = match[2] + '-version.' + (parseInt(match[3], 10) + 1);
fs.writeFileSync(packageJsonPath, content.replace(match[0], match[1] + '"version": "' + nextVersion + '"'));
console.log('bump-version: ' + match[2] + '-version.' + match[3] + ' -> ' + nextVersion);