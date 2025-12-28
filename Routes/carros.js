const express = require('express');
const router = express.Router();
const CarroDB = require('../Model/CarroDB');

//GET em /carros
router.get('/', function(req, res){
    CarroDB.getCarros(function(carros){
        res.json(carros);
    });
});

//GET em /carros/id
router.get('/:id', function(req, res){
    const id = req.params.id;
    CarroDB.getCarroById(id, function(carro){
        res.json(carro);
    });
});

//DELETE em /carros/id
router.delete('/:id', function(req, res){
    const id = req.params.id;
    console.log('Deletar carro ' + id);
    CarroDB.deledeleteById(id, function(affectedRows){
        res.json('Carro deletado com sucesso');
    });
});

//GET em /carros/esportivo
router.get('/tipo/:tipo', function(req, res){
    const tipo = req.params.tipo;
    CarroDB.getCarrosByTipo(tipo, function(carros){
        res.json(carros);
    });
});

//POST para salvar um novo carro
router.post('/', function(req, res){
    const carro = req.body;
    CarroDB.save(carro, function(carro){
        res.json({
            msg: 'Carro salvo com sucesso',
            carro
        });
    });
});

//UPDATE para atualizar um carro
router.put('/', function(req, res){
    const carro = req.body;
    CarroDB.update(carro, function(carro){
        res.json({
            msg: 'Carro atualizado com sucesso',
            carro
        });
    });
});

module.exports = router;