// const firstName = document.querySelector('#firstName');
// const lastName = document.querySelector('#lastName');
// const userEmail = document.querySelector('#email');
// const generalInquiry = document.querySelector('#general-Inquiry');
// const supportRequest = document.querySelector('#support');
// const message = document.querySelector('#message');
// const consent = document.querySelector('#consent');

// const submit = document.querySelector('button[type="submit"]')


// console.log(firstName, lastName, userEmail, generalInquiry, supportRequest, message, consent, submit)

// const inputsArray = [firstName, lastName, userEmail, message]


// const checkMissingInputs = (inputsArray) => {
//   inputsArray.forEach(element => {
//     const errorMessage =
//       document.getElementById(`${element.id}-Error`);
//       if(element.value.trim() === "" || element.ch){
//         errorMessage.classList.toggle('hidden')
//         element.classList.toggle('input-error')    
//       }      
//   });

// };

// const checkQueryType = () =>{
//     const generalContainer = generalInquiry.closest('.query');
//     const supportContainer = supportRequest.closest('.support');
//     if(!generalInquiry.checked && !supportRequest.checked){
//         const errorMessage = document.getElementById('query-error');
//         errorMessage.classList.toggle('hidden')
//         general
//         generalContainer.classList.toggle('input-error');
//         supportContainer.classList.toggle('input-error');
//     }    

// }

// submit.addEventListener('click', event => {
//   event.preventDefault();
//   checkMissingInputs(inputsArray);
//   checkQueryType();
// });


const fnameI = document.querySelector('#fname')
const lnameI = document.querySelector('#lname')
const emailI = document.querySelector('#email')
const btnGen = document.querySelector('#general')
const btnSupp = document.querySelector('#support')
const messageI = document.querySelector('#message')
const consentI = document.querySelector('#consent')
const submitBtn = document.querySelector('#submit')

const inputsArray = [fnameI, lnameI, messageI]

const checkIfBlank = (inputsArray) =>{

  inputsArray.forEach(element => {
    const isBlank = element.value.trim() === '';

       const errorMessage = document.getElementById(`${element.id}-error`)

      element.classList.toggle('error', isBlank);
      errorMessage.classList.toggle('hidden', !isBlank);
});


const emailIsBlank =
  emailI.value.trim() === '';

const emailIsInvalid =
  !emailIsBlank && emailI.validity.typeMismatch;

const emailError =
  document.getElementById('email-error');

if (emailIsBlank) {
  emailError.textContent = 'This field is required';
} else if (emailIsInvalid) {
  emailError.textContent =
    'Please enter a valid email address';
}

const emailHasError =
  emailIsBlank || emailIsInvalid;

emailI.classList.toggle(
  'error',
  emailHasError
);

emailError.classList.toggle(
  'hidden',
  !emailHasError
);

const queryIsMissing =
  !btnGen.checked && !btnSupp.checked;

const generalContainer = btnGen.closest('label');
const supportContainer = btnSupp.closest('label');
const queryError = document.getElementById('query-error');

generalContainer.classList.toggle(
  'error',
  queryIsMissing
);

supportContainer.classList.toggle(
  'error',
  queryIsMissing
);

queryError.classList.toggle(
  'hidden',
  !queryIsMissing
);



const consentIsMissing = !consentI.checked;

const consentError =
  document.getElementById('consent-error');

consentError.classList.toggle(
  'hidden',
  !consentIsMissing
);


consentError.classList.toggle(
  'hidden',
  !consentIsMissing
);


const textInputsAreValid = inputsArray.every(element => {
  return element.value.trim() !== '';
});

const formIsValid =
  textInputsAreValid &&
  !emailHasError &&
  !queryIsMissing &&
  !consentIsMissing;


const successMessage =
  document.getElementById('success-message');

successMessage.classList.toggle(
  'hidden',
  !formIsValid
);


    
}
const form = document.querySelector('form')


form.addEventListener('submit', event =>{
event.preventDefault();
checkIfBlank(inputsArray);

});