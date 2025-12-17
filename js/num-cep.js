function formatPhone(value){
    const digits = String(value).replace(/\D/g,'').slice(0,11);
    if(digits.length === 0) return '';
    if(digits.length <= 2) return '(' + digits;
    if(digits.length <= 6) return '(' + digits.slice(0,2) + ') ' + digits.slice(2);
    if(digits.length <= 10) return '(' + digits.slice(0,2) + ') ' + digits.slice(2,6) + '-' + digits.slice(6);
    return '(' + digits.slice(0,2) + ') ' + digits.slice(2,7) + '-' + digits.slice(7);
}

function formatCEP(value){
    const digits = String(value).replace(/\D/g,'').slice(0,8);
    if(digits.length === 0) return '';
    if(digits.length <= 5) return digits;
    return digits.slice(0,5) + '-' + digits.slice(5);
}

const tel = document.getElementById('telefone');
if(tel){
    tel.addEventListener('input', function(){ this.value = formatPhone(this.value); });
    tel.addEventListener('paste', function(e){
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData('text') || '';
    this.value = formatPhone(paste);
});
}

const cep = document.getElementById('cep');
if(cep){
    cep.setAttribute('inputmode','numeric');
    cep.setAttribute('pattern','[0-9]*');
    cep.addEventListener('input', function(){ this.value = formatCEP(this.value); });
    cep.addEventListener('paste', function(e){
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData).getData('text') || '';
        this.value = formatCEP(paste);
});
}

