var express = require('express');
var http = require('http');
var fs   = require('fs');
 
var app = express();
 
// express 서버를 6549포트로 구동
var server = app.listen(6549);
 
// express 서버 객체를 socket.io에 연동하고 socket.io 객체 io를 생성
var io = require('socket.io').listen(server);
 
// '/' url로 요청이 들어왔을때 /index.html 파일 보냄 app.js와 index.html 파일은 같은 경로에 존재
app.get('/', function (req,res){
    fs.readFile(__dirname+'/index_app.html',function(err,data){
        res.writeHead(200,{"Content-Type":"text/html"});
        res.end(data);
    })
});
// 웹 소켓이 연결됐을 때
io.sockets.on('connection', function(socket) {
    // 'linesend' 이벤트로 넘어오는 메세지를 받음
    socket.on('linesend', function(data) {
       // 전송된 메세지 출력
       console.log(data);
       // linesend 이벤트로 넘어오는 메세지를 linesend_toclient 메세지로 보냄
       socket.broadcast.emit('linesend_toclient', data);
     });
});