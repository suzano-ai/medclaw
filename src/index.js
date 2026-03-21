const sessionStore = require('./persistence/session_store');
const gateway = require('./gateway/openclaw_adapter');
function init(){
  gateway.start();
  // example session persistence
  sessionStore.append({id:'test-session',ts:Date.now(),messages:[]});
}
if(require.main===module) init();
module.exports = {init};
