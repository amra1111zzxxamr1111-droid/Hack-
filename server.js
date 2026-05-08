const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static('public'));

// صفحة الأدمن للتحكم
app.get('/admin-panel', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/admin.html'));
});

io.on('connection', (socket) => {
    console.log('Target Active: ' + socket.id);

    // استقبال الأوامر من صفحة الأدمن بشرط الباسورد
    socket.on('admin_command', (data) => {
        if (data.pass === '15102009') {
            io.emit('execute', { action: data.action });
            console.log('Order Executed: ' + data.action);
        } else {
            console.log('Wrong Password Attempt!');
        }
    });
});

http.listen(3000, () => { console.log('Server running on port 3000'); });