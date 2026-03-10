const myForm = document.querySelector('#myForm')

myForm.addEventListener('submit',function(e){
    e.preventDefault()
    console.log('form Submit');    
})