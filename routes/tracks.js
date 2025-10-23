import { Router } from 'express';
import  {getItems, getItem, createItem, updateItem,deleteItem} from '../controllers/tracks.js';
import {validatorCreateItem, validatorGetItem} from '../validators/tracks.js';


const router = Router();

// Rutas GET
//Lista todos los items
router.get('/', getItems);

// Lista un item   /tracks/:id
router.get('/:id', validatorGetItem, getItem);

//Rutas POST
//Crear un item
router.post('/',validatorCreateItem ,createItem);

//Borrar un item
router.delete('/:id', validatorGetItem, deleteItem);

//Modificar un item
//router.put('/:id',validatorGetItem,validatorCreateItem, updateItem);
//Sin validaciones
router.put('/:id', updateItem);


export default router;
