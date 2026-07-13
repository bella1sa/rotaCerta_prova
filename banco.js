const fs = require('fs');

function lerArquivo(){
    if (!fs.existsSync('motoristas.json')){
        fs.writeFileSync('motoristas.json','[]');
    }

const texto = fs.readFileSync('motoristas.json' , 'utf-8');

return JSON.parse(texto);
}

function salvarArquivo(lista){
    const texto = JSON.stringify(lista,null,2);
    fs.writeFileSync('motoristas.json',texto);
}

module.exports = {lerArquivo, salvarArquivo};