(async () => {

    const { value: generomusical } = await Swal.fire({
        title: "bienvenidos  a skeleton music",
        text: "el reproductor para mover el esquleto",
        footer:"esto nos ayudara a saber tus gustos",
        background: '#face91',
        input: 'select',
        inputPlaceholder: 'genero musical preferido',
        inputvalue: '',
        inputOptions: {
            pop: 'pop🎤',
            rock: 'rock🎸',
            urbano: 'urbano🏦',
        },

        customClass: {
            popup: 'ventana-class',
            confirmButton: 'confirmar',
            actions: 'contenido'
        },
        confirmButtonColor: '#4f0200',
        buttonsStyling: false,
        allowOutsideclick: false,
        backdrop: true,
    })

    if (generomusical) {
        Swal.fire({
            background: '#face91',
            icon: 'success',
            iconColor: '#4f0200 ',
            title: `selecionaste ${generomusical}`,
            customClass: {
                popup: 'ventana-class',
                confirmButton: 'confirmar',
                icon: 'icono-class',
            }
        })
    }
})()