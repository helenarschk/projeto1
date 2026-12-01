
 import Curta from '../models/curta.js';
 import Diretor from '../models/diretor.js';
  import Genero from '../models/genero.js';
  import Turma from '../models/turma.js';
 export default class controller {
 
    constructor() {

      this.homeAdmin = async (req, res) => {
          
          res.render('index')
        };
       
        this.home = async (req, res) => {
          const Curtas = await Curta.find({}).populate('diretor').populate('genero').populate('turma');
          res.render('site/index', {Curtas})
        };

        this.curtas = async (req, res) => {
          const Curtas = await Curta.find({}).populate('diretor').populate('genero').populate('turma');
          res.render('site/curtas', {Curtas})
        };

        this.diretores = async (req, res) => {
          const Diretores = await Diretor.find({}).populate('turma');
          res.render('site/diretores', {Diretores})
        };

        this.generos = async (req, res) => {
          const Generos = await Genero.find({});
          res.render('site/generos', {Generos})
        };

        this.turmas = async (req, res) => {
          const Turmas = await Turma.find({});
          res.render('site/turmas', {Turmas})
        };

    }
 }

