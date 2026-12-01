import express from 'express';
const router = express.Router();
import controller from '../controllers/controller.js'
const controle = new controller();

const caminhobase = 'site/'



router.get('/' , controle.homeAdmin)


router.get('/' + caminhobase, controle.home)
router.get('/' + caminhobase + "curtas", controle.curtas)
router.get('/' + caminhobase + "diretores", controle.diretores)
router.get('/' + caminhobase + "generos", controle.generos)
router.get('/' + caminhobase + "turmas", controle.turmas)

export default router