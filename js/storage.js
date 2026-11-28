/* Registro dos dados (banco do Claude, quando disponível). Retorna true/false. */
function save(d){
  var tryDb=function(){
    if(!window.claude||!claude.use)return Promise.resolve(false);
    return Promise.all([claude.use("db"),claude.use("user")]).then(function(r){
      var db=r[0],u=r[1];if(!db||!u)return false;
      return u.id().then(function(id){return db.doc("interesse/"+id).set(d)}).then(function(){return true});
    }).catch(function(){return false});
  };
  var timeout=new Promise(function(res){setTimeout(function(){res(false)},4000)});
  return Promise.race([tryDb(),timeout]);
}
