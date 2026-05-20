const a = () => {
    b();
};

const b = () => {
    console.log("Hola");
};

a();