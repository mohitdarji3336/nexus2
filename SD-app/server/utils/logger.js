const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

const logFile = path.join(logDir, 'app.log');

function formatMessage(level, message) {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}]: ${message}\n`;
}

function logToFile(formattedMessage) {
    fs.appendFile(logFile, formattedMessage, err => {
        if (err) {
            // fallback to console if file write fails
            console.error('Logger error:', err);
        }
    });
}

const logger = {
    info: (msg) => {
        const formatted = formatMessage('info', msg);
        console.log(formatted.trim());
        logToFile(formatted);
    },
    warn: (msg) => {
        const formatted = formatMessage('warn', msg);
        console.warn(formatted.trim());
        logToFile(formatted);
    },
    error: (msg) => {
        const formatted = formatMessage('error', msg);
        console.error(formatted.trim());
        logToFile(formatted);
    }
};

module.exports = logger;