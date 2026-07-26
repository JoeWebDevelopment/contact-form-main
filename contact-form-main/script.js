const firstName = document.querySelector('#firstName');
const lastName = document.querySelector('#lastName');
const userEmail = document.querySelector('#email');
const generalInquiry = document.querySelector('#general-Inquiry');
const supportRequest = document.querySelector('#support');
const message = document.querySelector('#message');
const consent = document.querySelector('#consent');

const submit = document.querySelector('button[type="submit"]')


console.log(firstName, lastName, userEmail, generalInquiry, supportRequest, message, consent, submit)

const inputsArray = [firstName, lastName, userEmail, message]


const checkMissingInputs = (inputsArray) => {
  inputsArray.forEach(element => {
    const errorMessage =
      document.getElementById(`${element.id}-Error`);
      if(element.value.trim() === "" || element.ch){
        errorMessage.classList.toggle('hidden')
        element.classList.toggle('input-error')    
      }      
  });

};

const checkQueryType = () =>{
    const generalContainer = generalInquiry.closest('.query');
    const supportContainer = supportRequest.closest('.support');
    if(!generalInquiry.checked && !supportRequest.checked){
        const errorMessage = document.getElementById('query-error');
        errorMessage.classList.toggle('hidden')
        general
        generalContainer.classList.toggle('input-error');
        supportContainer.classList.toggle('input-error');
    }    

}

submit.addEventListener('click', event => {
  event.preventDefault();
  checkMissingInputs(inputsArray);
  checkQueryType();
});


