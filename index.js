// template ID: template_ycy60sn
// service ID: service_iyyau0g
// public key: Ta5dDE3z7ssklgzCj

// forms refresh the page by default

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector('.modal__overlay--loading')
  const success = document.querySelector('.modal__overlay--success')
  loading.classList += " modal__overlay--visible"
  emailjs
    .sendForm(
      'service_iyyau0g',
      'template_ycy60sn',
      event.target,
      'Ta5dDE3z7ssklgzCj'
    ).then(() => {
      // force an error by typing the line below
      // throw new Error("error")
      loading.classList.remove("modal__overlay--visible")
      success.classList += " modal__overlay--visible"
    }).catch(() => {
      // catch is for just in case there is an error. It literally "catches" errors
      loading.classList.remove("modal__overlay--visible")
      alert(
        "The email service is temporarily unavailable. Please contact me directly at herasvictor670@gmail.com"
      )
    })
}