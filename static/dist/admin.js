document.querySelectorAll("form[data-confirm]").forEach(e=>{e.addEventListener("submit",t=>{window.confirm(e.dataset.confirm)||t.preventDefault()})});
