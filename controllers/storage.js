import storageModel from '../models/nosql/storage.js';
const PUBLIC_URL = process.env.PUBLIC_URL;

/**
 * Devuelvo lista 
 * @param {*} req 
 * @param {*} res 
 */
export const getItem = async (req, res) => {
    try {
        const { id } = matchedData(req);
        const data = await storageModel.findById(id);
     res.send({ data });
        }catch (error){
            console.error(error); // Corregido: imprime el error real
            res.status(500).send("ERROR_GET_FILE");
    }
};

/**
 * Recupero un elemento
 * @param {*} req 
 * @param {*} res 
 */
export const getItems = async (req, res) => {
    try{
        const data = await storageModel.find();
        res.send(data);
    }catch (error){
    console.error(error); // Corregido: imprime el error real
    res.status(500).send("ERROR_GET_FILES");
    }
};

/**
 * Creo un elemento 
 * @param {*} req 
 * @param {*} res 
 */
export const createItem = async (req, res) => {
    //La line de abajo es igual a: const body = req.body
    const {body, file } = req
    console.log('Este es el fichero ' + file);

    const fileData ={
        filename: file.filename,
        url: `${PUBLIC_URL}/${file.filename}`
    }
    
    const data = await storageModel.create(fileData);
    res.send({data});
};

/**
 * Actualizo un elemento
 * @param {*} req 
 * @param {*} res 
 */
export const updateItem = (req, res) => {};

/**
 * Elimino un elemento
 * @param {*} req 
 * @param {*} res 
 */
export const deleteItem = async (req, res) => {
  try {
    const { id } = matchedData(req);
    const dataFile = await storageModel.findById(id);
    const deleteResponse = await storageModel.delete({ _id: id });
    const { filename } = dataFile;
    const filePath = `${MEDIA_PATH}/${filename}`; //TODO c:/miproyecto/file-1232.png

    // fs.unlinkSync(filePath);
    const data = {
      filePath,
      deleted: deleteResponse.matchedCount,
    };

    res.send({ data });
  } catch (error) {
    console.error(error); // Corregido: imprime el error real
    res.status(500).send("ERROR_DELETE_FILE");
  }
};


//export default {getItems, getItem, createItem, updateItem, deleteItem};