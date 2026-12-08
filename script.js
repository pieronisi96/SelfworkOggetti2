let rubrica = {

  'contatti': [

      {'nome': 'Nicola', 
        'telefono': '3331111111'},

      {'nome': 'Lorenzo', 
        'telefono': '3332222222'},

      {'nome': 'Paola', 
        'telefono': '3333333333'},

      {'nome': 'Jenny',
        'telefono': '3334444444'}
  ],

  mostraContatti : function() {
    this.contatti.forEach( (contatto)=> console.log(`${contatto.nome}, ${contatto.telefono}`));
  },

  mostraSingoloContatto : function(nomeDaCercare) {
    let contattoTrovato = this.contatti.find( (contatto)=> contatto.nome === nomeDaCercare );

    if (contattoTrovato){
        console.log(`${contattoTrovato.nome}, ${contattoTrovato.telefono}`);
        
    } else {
        console.log('Non è stato trovato nessun contatto');
        
    }

  },

  eliminaContatto : function(nomeDaEliminare) {
    
    let listaNomi = this.contatti.map((contatto)=>contatto.nome);
    indice = listaNomi.indexOf(nomeDaEliminare);

    if (indice >= 0) {
        this.contatti.splice(indice);
        console.log(`${nomeDaEliminare} eliminato dalla rubrica`);
        
    } else {
        console.log(`${nomeDaEliminare} non presente in rubrica`);
        
    }    

  },

  aggiungiNuovoContatto : function(nome, telefono) {

    if(nome != '' && telefono != '') {

        this.contatti.push({

        'nome': nome,
        'telefono': telefono

        });

    }

  },

  modificaContatto : function(nome, nuovoNumero){

    let contattoTrovato = this.contatti.find((contatto)=>contatto.nome == nome);
    if (contattoTrovato) {
      contattoTrovato.telefono = nuovoNumero;
    
    } else {
      console.log('Contatto non trovato');
      
    }
  }

}


rubrica.mostraContatti();
console.log('-----');

rubrica.mostraSingoloContatto('Lorenzo');
console.log('-----');

rubrica.eliminaContatto('Paola');
console.log('-----');
rubrica.eliminaContatto('Antonio');
console.log('-----');
rubrica.aggiungiNuovoContatto('Piero','3207630958');
rubrica.mostraContatti();
console.log('-----');

rubrica.modificaContatto('Piero', '3207541203');
rubrica.mostraContatti();