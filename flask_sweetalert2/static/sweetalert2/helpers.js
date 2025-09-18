function js_notify(title = 'Success', pos = 'center', icon = '', show_confirm = true, theme="light") {
  Swal.fire({
    theme: theme || "light",
    position: pos,
    icon: icon || undefined,
    title: title,
    draggable: true,
    showConfirmButton: show_confirm
  });
}

function js_notify_autoclose(title = 'Success', pos = 'center', icon = '', show_confirm = false, delay = 5000, html = 'I will close in <b></b> seconds.', toast = false, theme="light") {
  // let timerInterval;
  Swal.fire({
    theme: theme || "light",
    position: pos,
    icon: icon || undefined,
    title: title,
    toast: toast,
    timer: delay,
    draggable: true,
    timerProgressBar: true,
    showConfirmButton: show_confirm,
    // html: html,
    // didOpen: () => {
    //     Swal.showLoading()
    //     const b = Swal.getHtmlContainer().querySelector('b')
    //     timerInterval = setInterval(() => {
    //         b.textContent = Swal.getTimerLeft() / 1000
    //     }, 100)
    // },
    // willClose: () => {
    //     clearInterval(timerInterval)
    // }
  });
}
