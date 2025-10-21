//
// Gestione riferimenti ai componenti della GUI
//
//const Button1 = document.getElementById('bt1')
const Button2 = document.getElementById('bt2')
const Button3 = document.getElementById('bt3')
const Button4 = document.getElementById('bt4')
const Label1 = document.getElementById('lb1')
const Select1 = document.getElementById('sel1')
const Select2 = document.getElementById('sel2')
const TextBox1 = document.getElementById('tx1')

//
// dati globali dell'applicazione
//
const Prodotti = [
    { codice: 'A001', descrizione: 'Pasta Barilla 0.5Kg', prezzo: 0.85 },
    { codice: 'A002', descrizione: 'Pane morbido senza crosta', prezzo: 1.15 },
    { codice: 'B001', descrizione: 'Vino Trento D.o.c.', prezzo: 10.0 },  
    { codice: 'B002', descrizione: 'Acqua Minerale Goccia di Carnia 1L', prezzo: 0.5 },
    { codice: 'C001', descrizione: 'Olio di Oliva Frantoio del Garda', prezzo: 8.40 }
]

//
// Associazione di eventi ad elementi della GUI
//
//Button1.addEventListener('click', Button1Click )
Button2.addEventListener('click', Button2Click )
Button3.addEventListener('click', Button3Click )
Button4.addEventListener('click', Button4Click )
Select1.addEventListener('change', Select1Change )


function OnLoad() {
    // Messaggi per le Textbox
    console.log("OnLoad eseguito")   
    //
    // Preparo le voci nel menu a tendina
    Select1.options.length = 0  // svuoto la Select1
    for( let i=0 ; i<Prodotti.length ; i++ ){    
        // creo l'elemento <option>
        const option = document.createElement('option')
        // imposto il primo elemento come selezionato di default
        if( i == 0 ) option.selected = true
        else option.selected = false
        // imposto le proprietà dell'elemento <option>
        option.value = Prodotti[i].codice
        option.text = Prodotti[i].descrizione
        //option.textContent = Prodotti[i].descrizione        
        //
        // Inserisco la <option> nel <select>
        Select1.appendChild( option ) 
    }
    // Svuoto la Select2 (Carrello)
    Select2.options.length = 0
}

//
// Callbacks associati ai vari eventi della GUI
//
function Button1Click(){   // Aggiungi..    
    
}

function Button2Click(){   // Rimuovi..
    
}

function Button3Click(){   // Visualizza..
    
}

function Button4Click(){   // Modifica..
    
}

function Select1Change(){
    
}





