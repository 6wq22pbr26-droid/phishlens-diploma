const fs = require('node:fs');
const path = require('node:path');
const base = path.resolve(path.dirname(require.resolve('onnxruntime-web')), '..');
const {onnx} = require(path.join(base,'lib/onnxjs/ort-schema/protobuf/onnx.js'));
function port(name, dims) {
  return {name,type:{tensorType:{elemType:1,shape:{dim:dims.map(dimValue => ({dimValue}))}}}};
}
const graph = {name:'PhishLens verification fixture',input:[port('x',[1,3])],output:[port('score',[1,1])],
initializer:[{name:'W',dims:[3,1],dataType:1,floatData:[1,1.2,0.5]}, {name:'b',dims:[1],dataType:1,floatData:[-2]}],
node:[{opType:'MatMul',input:['x','W'],output:['z']},{opType:'Add',input:['z','b'],output:['logit']},{opType:'Sigmoid',input:['logit'],output:['score']}]};
const model = {irVersion:8,opsetImport:[{version:13}],graph};
fs.writeFileSync('extension/demo.onnx',onnx.ModelProto.encode(model).finish());
