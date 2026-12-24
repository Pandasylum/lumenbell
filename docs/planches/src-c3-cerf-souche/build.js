const {chapitre}=require('../../../tools/timings/page_chapitre'),fs=require('fs');fs.writeFileSync(__dirname+'/../c3-cerf-souche.html',chapitre('ch3',fs.readFileSync(__dirname+'/ui.js','utf8')));
