import tracksModel from '../models/nosql/tracks.js';
import handleHttpError from '../helpers/handleError.js';
import { matchedData } from 'express-validator';

/**
 * Devuelvo lista 
 * @param {*} req 
 * @param {*} res 
 */
export const getItems = async (req, res) => {
    try{
    const data = await tracksModel.find({})
    res.send({data})
    }
    catch(error){
        handleHttpError(res,'ERROR: getItems')

    }
};

/**
 * Recupero un elemento
 * @param {*} req 
 * @param {*} res 
 */
export const getItem = async (req, res) => {
    try{
        req = matchedData(req);
        const {id} = req;
        const data = await tracksModel.findOneData(id);
        res.send({data})
    }catch(e)
    {
        handleHttpError(res, 'ERROR_GET_ITEMS')
    }
};

/**
 * Creo un elemento 
 * @param {*} req 
 * @param {*} res 
 */
export const createItem = async (req, res) => {
    try{
        const bodyLimpio = matchedData(req);
        //La line de abajo es igual a: const body = req.body
        const {body} = req
        console.log(body);
        const data = await tracksModel.create(body);
        res.send({body, bodyLimpio});
    }
    catch (error){
        handleHttpError(res,'ERROR: createItems');
    }
};

/**
 * Actualizo un elemento
 * @param {*} req 
 * @param {*} res 
 */
export const updateItem = async (req, res) => {
  try {
    const bodyLimpio = matchedData(req);
    const { id, ...body } = bodyLimpio;

    const data = await tracksModel.findOneAndUpdate(
      { _id: req.params.id }, // Filtro correcto
      {$set: {name:req.body.name}},
      {$set: {"artist.name": {
        name: req.body.artist.name,
        nickname: req.body.artist.nickname
      }}},
      { new: true } // Opcional: devuelve el documento actualizado
    );
    console.log(req.body);
    if (!data) {
      return res.status(404).send("ITEM_NOT_FOUND");
    }

    res.send({ data });
  } catch (error) {
    console.error(error); // Corregido: imprime el error real
    res.status(500).send("ERROR_UPDATE_ITEMS");
  }
};

/**
 * Elimino un elemento
 * @param {*} req 
 * @param {*} res 
 */
export const deleteItem = async (req, res) => {
    try{
        req = matchedData(req);
        const {id} = req;
        const data = await tracksModel.deleteOne({_id:id});
        res.send({data})
    }catch(e)
    {
        //console.log(e);
        res.status(500).send("ERROR_DELETE_ITEMS");
    }
    /**
     * try{
        req = matchedData(req);
        const {id} = req;
        const data = await tracksModel.findById(id);
        res.send({data})
    }catch(e)
    {
        handleHttpError(res, 'ERROR_GET_ITEMS')
    }
     */
};


//export default {getItems, getItem, createItem, updateItem, deleteItem};