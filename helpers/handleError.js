const handleHttpError = (res, message = 'Error genérico', code = 403) => {
    res.status(code);
    res.status({error: message});
    }



export default handleHttpError;