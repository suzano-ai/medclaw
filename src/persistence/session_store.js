// Simple JSONL session persistence
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname,'../../data/sessions.jsonl');
module.exports.append = function(session){
  const line = JSON.stringify(session)+"\n";
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.appendFileSync(file,line,'utf8');
}
