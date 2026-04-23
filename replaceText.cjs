const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'wrdlss.club', 'wrdlss.club');
const replacements = {
    'WRDLSS': 'GUARDIAN',
    'wrdlss': 'guardian',
    'BUREAU FOR PROGRAMMATIC DESIGN': 'KNOW BEFORE YOU LOSE',
    'B U R E A U   F O R   P R O G R A M M A T I C   D E S I G N': 'K N O W   B E F O R E   Y O U   L O S E',
    'BUREAU': 'GUARDIAN',
    'desk@wrdlss.club': 'support@guardian.so',
    '@wrdlss.club': '@guardian_sol',
    'HANDMADE BY WRDLSS': 'BUILT FOR BAGS HACKATHON'
};

function processDirectory(directory) {
    fs.readdirSync(directory).forEach(file => {
        const fullPath = path.join(directory, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (file.endsWith('.js') || file.endsWith('.html') || file.endsWith('.json')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;
            for (const [key, value] of Object.entries(replacements)) {
                // simple global replacement
                const regex = new RegExp(key, 'g');
                if (regex.test(content)) {
                    content = content.replace(regex, value);
                    modified = true;
                }
            }
            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Modified: ${fullPath}`);
            }
        }
    });
}

processDirectory(targetDir);
console.log('Replacement complete.');
