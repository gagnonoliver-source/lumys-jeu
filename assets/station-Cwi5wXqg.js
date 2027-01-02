import{AnimationClip as e,AnimationUtils as t,Bone as n,Box3 as r,BoxGeometry as i,BufferAttribute as a,BufferGeometry as o,CanvasTexture as s,CatmullRomCurve3 as c,CircleGeometry as l,ClampToEdgeWrapping as u,Color as d,ColorManagement as f,CylinderGeometry as p,DataTexture as m,DataUtils as h,DirectionalLight as g,ExtrudeGeometry as _,FileLoader as v,Float32BufferAttribute as y,GLSL3 as b,Group as x,HalfFloatType as S,HemisphereLight as C,ImageBitmapLoader as w,ImageLoader as T,InstancedBufferAttribute as E,InstancedMesh as D,InterleavedBuffer as ee,InterleavedBufferAttribute as O,Interpolant as k,InterpolateDiscrete as te,InterpolateLinear as ne,Line as re,LineBasicMaterial as A,LineLoop as ie,LineSegments as ae,LinearFilter as j,LinearMipmapLinearFilter as oe,LinearMipmapNearestFilter as se,LinearSRGBColorSpace as M,Loader as ce,LoaderUtils as le,LoopOnce as ue,Material as N,MathUtils as de,Matrix3 as fe,Matrix4 as P,Mesh as F,MeshBasicMaterial as I,MeshPhysicalMaterial as pe,MeshStandardMaterial as me,MirroredRepeatWrapping as he,NearestFilter as ge,NearestMipmapLinearFilter as L,NearestMipmapNearestFilter as _e,NumberKeyframeTrack as R,Object3D as z,OrthographicCamera as ve,PMREMGenerator as ye,PerspectiveCamera as be,Plane as xe,PlaneGeometry as Se,PointLight as Ce,Points as we,PointsMaterial as Te,PropertyBinding as Ee,QuadraticBezierCurve3 as De,Quaternion as Oe,QuaternionKeyframeTrack as ke,RGBAFormat as Ae,RGIntegerFormat as je,RepeatWrapping as Me,SRGBColorSpace as Ne,Scene as B,ShaderMaterial as Pe,ShadowMaterial as Fe,Shape as Ie,ShapeGeometry as Le,Skeleton as Re,SkinnedMesh as ze,Sphere as Be,SphereGeometry as V,SpotLight as Ve,Sprite as H,SpriteMaterial as He,Texture as Ue,TextureLoader as We,TorusGeometry as Ge,UnsignedIntType as Ke,Vector2 as U,Vector3 as W,Vector4 as qe,VectorKeyframeTrack as Je,WebGLRenderTarget as Ye,WebGLRenderer as Xe,t as G}from"./three.module-DmJekiuy.js";import{A as Ze,C as Qe,D as $e,E as et,F as tt,I as nt,M as K,N as rt,O as it,P as at,S as ot,T as st,_ as q,a as ct,b as lt,c as ut,d as dt,f as ft,g as pt,h as mt,i as ht,j as J,k as gt,l as _t,m as vt,n as yt,o as Y,p as bt,r as xt,s as St,t as Ct,u as wt,v as Tt,w as Et,x as X,y as Dt}from"./index-Db4x0y42.js";function Ot(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},s={},c=e[0].morphTargetsRelative,l=new o,u=0;for(let o=0;o<e.length;++o){let d=e[o],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. Make sure all geometries have the same number of attributes.`),null;if(c!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`.  .morphAttributes must be consistent throughout all geometries.`),null;s[e]===void 0&&(s[e]=[]),s[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+o+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,e,o),u+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}l.setIndex(n)}for(let e in a){let t=kt(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in s){let t=s[e][0].length;if(t===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<s[e].length;++r)t.push(s[e][r][n]);let r=kt(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}return l}function kt(e){let t,n,r,i=-1,o=0;for(let a=0;a<e.length;++a){let s=e[a];if(s.isInterleavedBufferAttribute)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported.`),null;if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=s.array.length}let s=new t(o),c=0;for(let t=0;t<e.length;++t)s.set(e[t].array,c),c+=e[t].array.length;let l=new a(s,n,r);return i!==void 0&&(l.gpuType=i),l}function At(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var jt=Math.PI*2;function Mt(e,t){let n=new Ie;return e.forEach(([r,i],a)=>{let o=n=>{let[o,s]=e[(a+n+e.length)%e.length],c=Math.min(.46,t/Math.hypot(o-r,s-i));return new U(r+(o-r)*c,-i-(s-i)*c)},s=o(-1),c=o(1);a?n.lineTo(s.x,s.y):n.moveTo(s.x,s.y),n.quadraticCurveTo(r,-i,c.x,c.y)}),n.closePath(),n}function Z(e,t,n){return[[-e+n,-t],[e-n,-t],[e,-t+n],[e,t-n],[e-n,t],[-e+n,t],[-e,t-n],[-e,-t+n]]}var Nt={pearl:yt.white,aluminum:yt.silver,graphite:yt.graphite,violet:yt.violet};function Pt(e=`decor`){let t=e===`chassis`,n=e!==`decor`,r=(e,t,n=.68)=>new me({color:e,roughness:t,metalness:n}),i=e=>new I({color:e}),a=n?Nt:X.materials,o=t?r(0xeeeef2,.36,.15):n?r(a.pearl,.38,.05):r(a.pearl,.285,.31),s=t?r(0xd8d9de,.53,.78):n?r(a.aluminum,.46,.9):r(a.aluminum,.31,.71),c=t?r(3158331,.54,.42):n?r(a.graphite,.5,.6):r(a.graphite,.32),l=t?r(8531353,.34,.76):n?r(a.violet,.5,.86):r(a.violet,.23),u=t?r(1447454,.48,.42):n?r(1842468,.5,.4):r(1052192,.48,.36),d=r(n?0xe4e5ea:0xe6e5ff,.14,.9),f=i(t?0xffffff:n?0xe8dcfb:0xc8abf5),m=t?f:i(n?0xf2f0fa:0xe39c61),h=t?f:i(0xfffaff),g=xt(G,1024,64,(e,r,i)=>{let a=e.createLinearGradient(0,0,r,0),o=t?[[0,`#bdbdbd`],[.11,`#dedede`],[.18,`#ffffff`],[.24,`#eeeeee`],[.36,`#bcbcbc`],[.46,`#ededed`],[.58,`#d7d7d7`],[.65,`#ffffff`],[.73,`#eaeaea`],[.82,`#c4c4c4`],[.92,`#dedede`],[1,`#bdbdbd`]]:n?[[0,`#cacbcd`],[.11,`#dedee0`],[.17,`#fcfcfc`],[.21,`#f3f3f4`],[.36,`#cbcbcd`],[.44,`#ededef`],[.58,`#dadadc`],[.64,`#fdfdfd`],[.71,`#ebebec`],[.82,`#d2d2d4`],[.91,`#dedee0`],[1,`#cacbcd`]]:[[0,`#9086b1`],[.11,`#bab2d5`],[.17,`#fcfaff`],[.21,`#eee8ff`],[.36,`#9187a7`],[.44,`#e2daf5`],[.58,`#b3a5ce`],[.64,`#fffaff`],[.71,`#dad0ec`],[.82,`#a297b3`],[.91,`#b8b2da`],[1,`#9086b1`]];for(let[e,t]of o)a.addColorStop(e,t);e.fillStyle=a,e.fillRect(0,0,r,i);for(let t=0;t<1e4;t++)e.fillStyle=t%2?`#ffffff0c`:n?`#1010140c`:`#1009270c`,e.fillRect(t*1297%r,Math.floor(t*t*.181)%i,1,1)});if(g.wrapS=g.wrapT=Me,g.repeat.set(.19,.19),g.rotation=.64,t){let e=xt(G,128,128,(e,t,n)=>{let r=217;for(let i=0;i<n;i++)for(let n=0;n<t;n++){r=Math.imul(r,1664525)+0x3c6ef35f>>>0;let t=180+(r>>>26);e.fillStyle=`rgb(${t},${t},${t})`,e.fillRect(n,i,1,1)}},!1);e.wrapS=e.wrapT=Me,s.roughnessMap=e}o.map=g,s.map=g,c.map=g,l.map=g;let v=xt(G,128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.12,.81],[.36,.38],[.65,.11],[1,0]])t.addColorStop(e,`rgba(255,255,255,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,128,128)}),y=(e,t,n=!0)=>new I({map:v,color:e,transparent:!0,depthWrite:!1,opacity:t,blending:n?2:1}),b=t?y(0xffffff,.16):y(n?0xcfc6ea:9720826,n?.2:.46),S=t?b:n?y(0xf2f0fa,.2):y(0xf39857,.39),C=y(n?328968:196878,.94,!1),w=(e,t,n,r=0,i=0,a=0)=>{let o=new F(t,n);return o.position.set(r,i,a),e.add(o),o};function T(e,t,n,r,i,a=.025,o=.08,s){let c=Mt(t,o);s&&c.holes.push(Mt(s,o));let l=new _(c,{depth:r,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:a>.035?3:2,curveSegments:o>.09?5:2,steps:1});return l.rotateX(-Math.PI/2),w(e,l,i,0,n-r-a,0)}let E=(e,t,n,r,i,a=t)=>w(e,new p(a,t,n,t>.35?48:24),i,0,r,0),D=(e,t,n,r,i)=>{let a=w(e,new Ge(t,n,6,t>.45?56:32),i,0,r,0);return a.rotation.x=-Math.PI/2,a},ee=(e,t,n,r,i,a,o,s=0)=>{let c=w(e,new Se(i,a).rotateX(-Math.PI/2),o,t,n,r);return c.rotation.y=-s,c.renderOrder=o===C?1:3,c};function O(e,t,n,r,i,a=0,o=!1,s=.048){let c=new x;c.position.set(t,n,r),c.rotation.y=-a,e.add(c),T(c,Z(i/2+.065,s*1.35,s),0,.027,u,.012,.018),T(c,Z(i/2,s,s*.8),.014,.016,o?m:f,.006,.008),T(c,Z(i*.46,s*.32,s*.28),.021,.008,h,0,.006),ee(c,0,.034,0,i*2.08,.4,o?S:b),ee(c,0,.035,0,i*1.95,.22,o?S:b)}return{metal:r,unlit:i,pearl:o,silver:s,dark:c,violet:l,black:u,chrome:d,neon:f,warm:m,white:h,glow:b,shadow:C,soft:y,mesh:w,plate:T,cylinder:E,ring:D,wash:ee,strip:O}}function Ft(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new Map;e.traverse(e=>{if(!e.isMesh)return;let r=e.geometry.index?e.geometry.toNonIndexed():e.geometry;r!==e.geometry&&e.geometry.dispose(),r.applyMatrix4(new P().multiplyMatrices(t,e.matrixWorld));let i=n.get(e.material)??[];i.push(r),n.set(e.material,i)}),e.clear(),n.forEach((t,n)=>{let r=new F(Ot(t),n);n.transparent&&(r.renderOrder=n.blending===2?3:1),e.add(r),t.forEach(e=>e.dispose())})}function It(e){let t=xt(G,1024,512,e=>{let t=e.createLinearGradient(0,0,0,512);for(let[e,n]of[[0,`#e6e6ea`],[.32,`#5a5b66`],[.48,`#2b2c33`],[.62,`#4d4a5c`],[1,`#121216`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,1024,512);for(let t of[25,210,520,783])e.fillStyle=`#ffffff`,e.fillRect(t,78,115,55),e.fillRect(t+48,148,19,128),e.fillStyle=`#b4aed0`,e.fillRect(t,274,200,12),e.fillStyle=`#fafaff`,e.fillRect(t+14,175,26,34)});t.mapping=303;let n=new ye(e),r=n.fromEquirectangular(t);return t.dispose(),n.dispose(),r}var Lt=class extends ce{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ht(e)}),this.register(function(e){return new Zt(e)}),this.register(function(e){return new Qt(e)}),this.register(function(e){return new $t(e)}),this.register(function(e){return new Wt(e)}),this.register(function(e){return new Gt(e)}),this.register(function(e){return new Kt(e)}),this.register(function(e){return new qt(e)}),this.register(function(e){return new Vt(e)}),this.register(function(e){return new Jt(e)}),this.register(function(e){return new Ut(e)}),this.register(function(e){return new Xt(e)}),this.register(function(e){return new Yt(e)}),this.register(function(e){return new zt(e)}),this.register(function(e){return new en(e)}),this.register(function(e){return new tn(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=le.extractUrlBase(e);a=le.resolveURL(t,this.path)}else a=le.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new v(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw Error(`THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".`)}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===nn){try{a[Q.KHR_BINARY_GLTF]=new on(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Mn(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Q.KHR_MATERIALS_UNLIT:a[t]=new Bt;break;case Q.KHR_DRACO_MESH_COMPRESSION:a[t]=new sn(i,this.dracoLoader);break;case Q.KHR_TEXTURE_TRANSFORM:a[t]=new cn;break;case Q.KHR_MESH_QUANTIZATION:a[t]=new ln;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Rt(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},zt=class{constructor(e){this.parser=e,this.name=Q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new d(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],M);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new g(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Ce(s),o.distance=c;break;case`spot`:o=new Ve(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),o.decay=2,wn(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Bt=class{constructor(){this.name=Q.KHR_MATERIALS_UNLIT}getMaterialType(){return I}extendParams(e,t,n){let r=[];e.color=new d(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],M),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ne))}return Promise.all(r)}},Vt=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ht=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(i)}},Ut=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},Wt=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new d(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],M)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,Ne)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},Gt=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},Kt=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new d().setRGB(o[0],o[1],o[2],M),Promise.all(i)}},qt=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},Jt=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new d().setRGB(o[0],o[1],o[2],M),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,Ne)),Promise.all(i)}},Yt=class{constructor(e){this.parser=e,this.name=Q.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},Xt=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:pe}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},Zt=class{constructor(e){this.parser=e,this.name=Q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Qt=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: WebP required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||=new Promise(function(e){let t=new Image;t.src=`data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA`,t.onload=t.onerror=function(){e(t.height===1)}}),this.isSupported}},$t=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: AVIF required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||=new Promise(function(e){let t=new Image;t.src=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=`,t.onload=t.onerror=function(){e(t.height===1)}}),this.isSupported}},en=class{constructor(e){this.name=Q.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},tn=class{constructor(e){this.name=Q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==pn.TRIANGLES&&e.mode!==pn.TRIANGLE_STRIP&&e.mode!==pn.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new P,n=new W,a=new Oe,s=new W(1,1,1),c=new D(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new E(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);z.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},nn=`glTF`,rn=12,an={JSON:0x4e4f534a,BIN:5130562},on=class{constructor(e){this.name=Q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,rn),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nn)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-rn,i=new DataView(e,rn),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===an.JSON){let r=new Uint8Array(e,rn+a,t);this.content=n.decode(r)}else if(r===an.BIN){let n=rn+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},sn=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=vn[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=vn[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=mn[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,M,n)})})}},cn=class{constructor(){this.name=Q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ln=class{constructor(){this.name=Q.KHR_MESH_QUANTIZATION}},un=class extends k{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},dn=new Oe,fn=class extends un{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return dn.fromArray(i).normalize().toArray(i),i}},pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hn={9728:ge,9729:j,9984:_e,9985:se,9986:L,9987:oe},gn={33071:u,33648:he,10497:Me},_n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vn={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},yn={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},bn={CUBICSPLINE:void 0,LINEAR:ne,STEP:te},xn={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Sn(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new me({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Cn(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function wn(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Tn(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function En(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Dn(e){let t,n=e.extensions&&e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+On(n.attributes):e.indices+`:`+On(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+On(e.targets[n]);return t}function On(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function kn(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function An(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:`image/png`}var jn=new P,Mn=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rt,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,i=-1;typeof navigator<`u`&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf(`Firefox`)>-1,i=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),this.textureLoader=typeof createImageBitmap>`u`||n||r&&i<98?new We(this.options.manager):new w(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new v(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Cn(i,a,r),wn(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(le.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=_n[r.type],t=mn[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new a(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],o=_n[r.type],s=mn[r.componentType],c=s.BYTES_PER_ELEMENT,l=c*o,u=r.byteOffset||0,d=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,f=r.normalized===!0,p,m;if(d&&d!==l){let e=Math.floor(u/d),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,a=t.cache.get(n);a||(p=new s(i,e*d,r.count*d/c),a=new ee(p,d/c),t.cache.add(n,a)),m=new O(a,o,u%d/c,f)}else p=i===null?new s(r.count*o):new s(i,u,r.count*o),m=new a(p,o,f);if(r.sparse!==void 0){let t=_n.SCALAR,n=mn[r.sparse.indices.componentType],c=r.sparse.indices.byteOffset||0,l=r.sparse.values.byteOffset||0,u=new n(e[1],c,r.sparse.count*t),d=new s(e[2],l,r.sparse.count*o);i!==null&&(m=new a(m.array.slice(),m.itemSize,m.normalized));for(let e=0,t=u.length;e<t;e++){let t=u[e];if(m.setX(t,d[e*o]),o>=2&&m.setY(t,d[e*o+1]),o>=3&&m.setZ(t,d[e*o+2]),o>=4&&m.setW(t,d[e*o+3]),o>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=hn[n.magFilter]||1006,t.minFilter=hn[n.minFilter]||1008,t.wrapS=gn[n.wrapS]||1e3,t.wrapT=gn[n.wrapT]||1e3,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Ue(e);t.needsUpdate=!0,n(t)}),t.load(le.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),e.userData.mimeType=a.mimeType||An(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Te,N.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new A,N.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return me}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Q.KHR_MATERIALS_UNLIT]){let e=r[Q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new d(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],M),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ne)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||xn.OPAQUE;if(l===xn.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===xn.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==I&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==I&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==I){let e=i.emissiveFactor;o.emissive=new d().setRGB(e[0],e[1],e[2],M)}return i.emissiveTexture!==void 0&&a!==I&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ne)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),wn(n,i),t.associations.set(n,{materials:e}),i.extensions&&Cn(r,n,i),n})}createUniqueName(e){let t=Ee.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Pn(n,e,t)})}let a=[];for(let n=0,s=e.length;n<s;n++){let s=e[n],c=Dn(s),l=r[c];if(l)a.push(l.promise);else{let e;e=s.extensions&&s.extensions[Q.KHR_DRACO_MESH_COMPRESSION]?i(s):Pn(new o,s,t),r[c]={primitive:s,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Sn(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===pn.TRIANGLES||u.mode===pn.TRIANGLE_STRIP||u.mode===pn.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new ze(l,f):new F(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===pn.TRIANGLE_STRIP?d.geometry=At(d.geometry,1):u.mode===pn.TRIANGLE_FAN&&(d.geometry=At(d.geometry,2));else if(u.mode===pn.LINES)d=new ae(l,f);else if(u.mode===pn.LINE_STRIP)d=new re(l,f);else if(u.mode===pn.LINE_LOOP)d=new ie(l,f);else if(u.mode===pn.POINTS)d=new we(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&En(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),wn(d,i),u.extensions&&Cn(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Cn(r,c[0],i),c[0];let l=new x;i.extensions&&Cn(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new be(de.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ve(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new P;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Re(i,a)})}loadAnimation(t){let n=this.json,r=this,i=n.animations[t],a=i.name?i.name:`animation_`+t,o=[],s=[],c=[],l=[],u=[];for(let e=0,t=i.channels.length;e<t;e++){let t=i.channels[e],n=i.samplers[t.sampler],r=t.target,a=r.node,d=i.parameters===void 0?n.input:i.parameters[n.input],f=i.parameters===void 0?n.output:i.parameters[n.output];r.node!==void 0&&(o.push(this.getDependency(`node`,a)),s.push(this.getDependency(`accessor`,d)),c.push(this.getDependency(`accessor`,f)),l.push(n),u.push(r))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(t){let n=t[0],i=t[1],o=t[2],s=t[3],c=t[4],l=[];for(let e=0,t=n.length;e<t;e++){let t=n[e],a=i[e],u=o[e],d=s[e],f=c[e];if(t===void 0)continue;t.updateMatrix&&t.updateMatrix();let p=r._createAnimationTracks(t,a,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}return new e(a,void 0,l)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,jn)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,r=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],o=a.name?i.createUniqueName(a.name):``,s=[],c=i._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return c&&s.push(c),a.camera!==void 0&&s.push(i.getDependency(`camera`,a.camera).then(function(e){return i._getNodeRef(i.cameraCache,a.camera,e)})),i._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){s.push(e)}),this.nodeCache[e]=Promise.all(s).then(function(t){let s;if(s=a.isBone===!0?new n:t.length>1?new x:t.length===1?t[0]:new z,s!==t[0])for(let e=0,n=t.length;e<n;e++)s.add(t[e]);if(a.name&&(s.userData.name=a.name,s.name=o),wn(s,a),a.extensions&&Cn(r,s,a),a.matrix!==void 0){let e=new P;e.fromArray(a.matrix),s.applyMatrix4(e)}else a.translation!==void 0&&s.position.fromArray(a.translation),a.rotation!==void 0&&s.quaternion.fromArray(a.rotation),a.scale!==void 0&&s.scale.fromArray(a.scale);return i.associations.has(s)||i.associations.set(s,{}),i.associations.get(s).nodes=e,s}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new x;n.name&&(i.name=r.createUniqueName(n.name)),wn(i,n),n.extensions&&Cn(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof N||e instanceof Ue)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];yn[i.path]===yn.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(yn[i.path]){case yn.weights:c=R;break;case yn.rotation:c=ke;break;case yn.position:case yn.scale:c=Je;break;default:c=n.itemSize===1?R:Je}let l=r.interpolation===void 0?ne:bn[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+yn[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=kn(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ke?fn:un)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Nn(e,t,n){let i=t.attributes,a=new r;if(i.POSITION!==void 0){let e=n.json.accessors[i.POSITION],t=e.min,r=e.max;if(t!==void 0&&r!==void 0){if(a.set(new W(t[0],t[1],t[2]),new W(r[0],r[1],r[2])),e.normalized){let t=kn(mn[e.componentType]);a.min.multiplyScalar(t),a.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let o=t.targets;if(o!==void 0){let e=new W,t=new W;for(let r=0,i=o.length;r<i;r++){let i=o[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=kn(mn[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}a.expandByVector(e)}e.boundingBox=a;let s=new Be;a.getCenter(s.center),s.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=s}function Pn(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=vn[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return f.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${f.workingColorSpace}" not supported.`),wn(e,t),Nn(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Tn(e,t.targets,n)})}var Fn=Object.assign({"../../assets/cobblemon/abomasnow.glb":()=>J(()=>import(`./abomasnow-8N4hpBNY.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/absol.glb":()=>J(()=>import(`./absol-D7YV44Y2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/aegislash.glb":()=>J(()=>import(`./aegislash-Cn5suNyR.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/aggron.glb":()=>J(()=>import(`./aggron-CWmGKqHh.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/altaria.glb":()=>J(()=>import(`./altaria-D05fetgw.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/amaura.glb":()=>J(()=>import(`./amaura-nUfh3wHn.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/arctovish.glb":()=>J(()=>import(`./arctovish-CQuRylFK.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/arctozolt.glb":()=>J(()=>import(`./arctozolt-Cn6yUbU2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ariados.glb":()=>J(()=>import(`./ariados-Bdh-0P2p.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/aron.glb":()=>J(()=>import(`./aron-BUhlc7kP.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/audino.glb":()=>J(()=>import(`./audino-tyr_2h-G.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/aurorus.glb":()=>J(()=>import(`./aurorus-BgBbyWyQ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/axew.glb":()=>J(()=>import(`./axew-BfhVMzYZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/azumarill.glb":()=>J(()=>import(`./azumarill-D__Jq4OF.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/azurill.glb":()=>J(()=>import(`./azurill-CutgL7jO.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/baltoy.glb":()=>J(()=>import(`./baltoy-CIhQ8WKf.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/barboach.glb":()=>J(()=>import(`./barboach-D1psmGqg.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/basculin.glb":()=>J(()=>import(`./basculin-Cz6jbJyi.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bastiodon.glb":()=>J(()=>import(`./bastiodon-BnrYGeHD.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/beautifly.glb":()=>J(()=>import(`./beautifly-D_7P61u6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/beldum.glb":()=>J(()=>import(`./beldum-Cp0EWcqv.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bellibolt.glb":()=>J(()=>import(`./bellibolt-CnmFKmLy.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bellossom.glb":()=>J(()=>import(`./bellossom-GokfB6PF.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bibarel.glb":()=>J(()=>import(`./bibarel-DDbJK8Xe.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bidoof.glb":()=>J(()=>import(`./bidoof-CeZGhWG_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/blastoise.glb":()=>J(()=>import(`./blastoise-Dgi_eX3i.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/blaziken.glb":()=>J(()=>import(`./blaziken-BIdobysS.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/breloom.glb":()=>J(()=>import(`./breloom-m3fmXkz_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bronzong.glb":()=>J(()=>import(`./bronzong-CShRGK3y.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bronzor.glb":()=>J(()=>import(`./bronzor-BUPtKcc8.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bulbasaur.glb":()=>J(()=>import(`./bulbasaur-CNmUxqZ7.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/bunnelby.glb":()=>J(()=>import(`./bunnelby-d2ONcmQ9.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/burmy.glb":()=>J(()=>import(`./burmy-CYZn8OgP.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cacnea.glb":()=>J(()=>import(`./cacnea-C9rfKkW-.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cacturne.glb":()=>J(()=>import(`./cacturne-DvipSLs4.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/camerupt.glb":()=>J(()=>import(`./camerupt-Bn6KIp_o.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/capsakid.glb":()=>J(()=>import(`./capsakid-C7k2xch2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/carbink.glb":()=>J(()=>import(`./carbink-BVa1SNA_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/carvanha.glb":()=>J(()=>import(`./carvanha-DlMZUDXN.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/centiskorch.glb":()=>J(()=>import(`./centiskorch-DxBydSZB.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chandelure.glb":()=>J(()=>import(`./chandelure-1fvMi8-G.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/charizard.glb":()=>J(()=>import(`./charizard-CbnWAQja.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/charmander.glb":()=>J(()=>import(`./charmander-CmNAJaZE.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chesnaught.glb":()=>J(()=>import(`./chesnaught-DGb4GdhI.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chespin.glb":()=>J(()=>import(`./chespin-D8QMjzbr.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chikorita.glb":()=>J(()=>import(`./chikorita-Dx44T-IZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chimchar.glb":()=>J(()=>import(`./chimchar-CfzNXAdb.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chimecho.glb":()=>J(()=>import(`./chimecho-BlyC1qeP.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chinchou.glb":()=>J(()=>import(`./chinchou-CSM_M3Wu.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/chingling.glb":()=>J(()=>import(`./chingling-D0NxeEtJ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/claydol.glb":()=>J(()=>import(`./claydol-D_tApY2Q.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/clefable.glb":()=>J(()=>import(`./clefable-j5Bjwixy.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cleffa.glb":()=>J(()=>import(`./cleffa-BMMTYh2g.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/clobbopus.glb":()=>J(()=>import(`./clobbopus-Dl9GRwqD.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/comfey.glb":()=>J(()=>import(`./comfey-DxpBuC80.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/corviknight.glb":()=>J(()=>import(`./corviknight-wU9fkAA6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cottonee.glb":()=>J(()=>import(`./cottonee-Dvb9vuKl.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/crabominable.glb":()=>J(()=>import(`./crabominable-xDZB-iHi.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/crabrawler.glb":()=>J(()=>import(`./crabrawler-BS6MJwWs.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cradily.glb":()=>J(()=>import(`./cradily-CqEHKU9s.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/croagunk.glb":()=>J(()=>import(`./croagunk-BbCt11wk.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/crobat.glb":()=>J(()=>import(`./crobat-BRDxUMVa.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cubone.glb":()=>J(()=>import(`./cubone-NRZ-vtPE.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cutiefly.glb":()=>J(()=>import(`./cutiefly-D5LOhT-V.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/cyclizar.glb":()=>J(()=>import(`./cyclizar-VWjYL04l.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/darmanitan.glb":()=>J(()=>import(`./darmanitan-CI7xKmyZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/darumaka.glb":()=>J(()=>import(`./darumaka-URQERVvf.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/decidueye-hisuian.glb":()=>J(()=>import(`./decidueye-hisuian-DoBxsbVK.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/decidueye.glb":()=>J(()=>import(`./decidueye-CJaGr7iI.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dedenne.glb":()=>J(()=>import(`./dedenne-BLrpukD6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/deino.glb":()=>J(()=>import(`./deino-BABUHxo4.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dhelmise.glb":()=>J(()=>import(`./dhelmise-C39yBZ0d.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/diggersby.glb":()=>J(()=>import(`./diggersby-n5trgJrY.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dondozo.glb":()=>J(()=>import(`./dondozo-8U9Xiavo.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/donphan.glb":()=>J(()=>import(`./donphan-C7Ki53CB.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dracovish.glb":()=>J(()=>import(`./dracovish-Cs1peE7f.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dracozolt.glb":()=>J(()=>import(`./dracozolt-DEClxYmz.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dragalge.glb":()=>J(()=>import(`./dragalge-Bk_XDrjE.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/drampa.glb":()=>J(()=>import(`./drampa-DG0BI1ac.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/drifblim.glb":()=>J(()=>import(`./drifblim-BB250Ra6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/drifloon.glb":()=>J(()=>import(`./drifloon-McZAgnk6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/druddigon.glb":()=>J(()=>import(`./druddigon-BAqJ4xg8.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/durant.glb":()=>J(()=>import(`./durant-CJT0AZPP.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dusknoir.glb":()=>J(()=>import(`./dusknoir-7OAw8zPL.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/duskull.glb":()=>J(()=>import(`./duskull-CUEY8sT7.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/dustox.glb":()=>J(()=>import(`./dustox-ClyjXQ6s.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/eevee.glb":()=>J(()=>import(`./eevee-kv6Qpcbt.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/electivire.glb":()=>J(()=>import(`./electivire-B3ozCGjJ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/electrike.glb":()=>J(()=>import(`./electrike-DnfQgMW-.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/electrode.glb":()=>J(()=>import(`./electrode-nr2TeqlS.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/elekid.glb":()=>J(()=>import(`./elekid-DuepG6z-.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/emboar.glb":()=>J(()=>import(`./emboar-Bw625JVb.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/emolga.glb":()=>J(()=>import(`./emolga-lhpk0jt_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/empoleon.glb":()=>J(()=>import(`./empoleon-KTvQ6Y3M.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/espeon.glb":()=>J(()=>import(`./espeon-DmUGF8zb.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/feebas.glb":()=>J(()=>import(`./feebas-CoDnHQYV.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/feraligatr.glb":()=>J(()=>import(`./feraligatr-C4gIrBpv.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ferroseed.glb":()=>J(()=>import(`./ferroseed-D9r_cN2F.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ferrothorn.glb":()=>J(()=>import(`./ferrothorn-CM9fc6xs.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/finizen.glb":()=>J(()=>import(`./finizen-EIQdclBN.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/finneon.glb":()=>J(()=>import(`./finneon-PjOS4M2S.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/flamigo.glb":()=>J(()=>import(`./flamigo-CM1QEjwN.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/flareon.glb":()=>J(()=>import(`./flareon-BZ4R_QiS.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/fletchling.glb":()=>J(()=>import(`./fletchling-CmhfsdZ1.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/frillish.glb":()=>J(()=>import(`./frillish-C7E01XCw.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/froslass.glb":()=>J(()=>import(`./froslass-CktzX7G_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/furfrou.glb":()=>J(()=>import(`./furfrou--NMc6iZX.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gallade.glb":()=>J(()=>import(`./gallade-Djl0nrur.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/galvantula.glb":()=>J(()=>import(`./galvantula-C1aYW3Yn.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/garchomp.glb":()=>J(()=>import(`./garchomp-C0f7lb42.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gardevoir.glb":()=>J(()=>import(`./gardevoir-Dn-wOvrO.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gastly.glb":()=>J(()=>import(`./gastly-zGu4ESXU.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gengar.glb":()=>J(()=>import(`./gengar-CkXJd-ln.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/geodude.glb":()=>J(()=>import(`./geodude-BOCDelhV.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gible.glb":()=>J(()=>import(`./gible-Bevli1sQ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/glaceon.glb":()=>J(()=>import(`./glaceon-Dw32GTD8.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/glalie.glb":()=>J(()=>import(`./glalie-AK8CbaKs.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gligar.glb":()=>J(()=>import(`./gligar-CuhLQsbl.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gliscor.glb":()=>J(()=>import(`./gliscor-EQajPID6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/golem.glb":()=>J(()=>import(`./golem-Bumqlkw7.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/golett.glb":()=>J(()=>import(`./golett-CpL8um7Y.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/golurk.glb":()=>J(()=>import(`./golurk-DUtLfgDz.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/goodra.glb":()=>J(()=>import(`./goodra-BDoDv9hZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/goomy.glb":()=>J(()=>import(`./goomy-BxWYEzHj.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gothita.glb":()=>J(()=>import(`./gothita-BkDcqKqg.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gothitelle.glb":()=>J(()=>import(`./gothitelle-DmU7h_MW.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/gourgeist.glb":()=>J(()=>import(`./gourgeist-DvAvLiNt.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/grapploct.glb":()=>J(()=>import(`./grapploct-nVhhAgEA.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/grimmsnarl.glb":()=>J(()=>import(`./grimmsnarl-1RTjX2Tj.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/grumpig.glb":()=>J(()=>import(`./grumpig-CbRf_vCq.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/hariyama.glb":()=>J(()=>import(`./hariyama-B7mux1ko.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/hatenna.glb":()=>J(()=>import(`./hatenna-B9udquL3.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/hatterene.glb":()=>J(()=>import(`./hatterene-DIF2h1vB.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/haxorus.glb":()=>J(()=>import(`./haxorus-D3ih9rzD.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/heatmor.glb":()=>J(()=>import(`./heatmor-Cm_HvKlg.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/heliolisk.glb":()=>J(()=>import(`./heliolisk-BH2BlAuT.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/helioptile.glb":()=>J(()=>import(`./helioptile-WJayQrGD.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/hippopotas.glb":()=>J(()=>import(`./hippopotas-C-CL68hA.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/hippowdon.glb":()=>J(()=>import(`./hippowdon-1UdodhJg.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/honedge.glb":()=>J(()=>import(`./honedge-5jYmFnHc.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/houndoom.glb":()=>J(()=>import(`./houndoom-ChHJJJsn.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/houndour.glb":()=>J(()=>import(`./houndour-Dov3LEL6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/hydreigon.glb":()=>J(()=>import(`./hydreigon-BNhYJFRx.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/igglybuff.glb":()=>J(()=>import(`./igglybuff-Db1tX90l.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/impidimp.glb":()=>J(()=>import(`./impidimp-dQOdvfUl.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/infernape.glb":()=>J(()=>import(`./infernape-CTo4Q3ya.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/jellicent.glb":()=>J(()=>import(`./jellicent-DJKZzlPr.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/jolteon.glb":()=>J(()=>import(`./jolteon-BmBw6jKu.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/joltik.glb":()=>J(()=>import(`./joltik-GVR7AFOI.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/jynx.glb":()=>J(()=>import(`./jynx-BHBJ08vC.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/kilowattrel.glb":()=>J(()=>import(`./kilowattrel-Dv9zW5x0.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/kingambit.glb":()=>J(()=>import(`./kingambit-DVj219Xo.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/kingler.glb":()=>J(()=>import(`./kingler-BgP0hxGO.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/kleavor.glb":()=>J(()=>import(`./kleavor-D_sW0wvX.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/klink.glb":()=>J(()=>import(`./klink-A94PIvex.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/klinklang.glb":()=>J(()=>import(`./klinklang-Df18l4lD.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/krabby.glb":()=>J(()=>import(`./krabby-CAxTLZfF.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/krookodile.glb":()=>J(()=>import(`./krookodile-CN8I4X_t.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/lanturn.glb":()=>J(()=>import(`./lanturn-C8mV6kWh.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/larvitar.glb":()=>J(()=>import(`./larvitar-BeTciyT_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/leafeon.glb":()=>J(()=>import(`./leafeon-ZYdAWWPj.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ledian.glb":()=>J(()=>import(`./ledian-O3_EqxvK.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ledyba.glb":()=>J(()=>import(`./ledyba-BYn3UN3r.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/lileep.glb":()=>J(()=>import(`./lileep-sDZwi6r6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/litleo.glb":()=>J(()=>import(`./litleo-eMMATGb2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/litwick.glb":()=>J(()=>import(`./litwick-CMEqqvp2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/lotad.glb":()=>J(()=>import(`./lotad-CBLSdZwp.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/lucario.glb":()=>J(()=>import(`./lucario-BYu6rnWP.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ludicolo.glb":()=>J(()=>import(`./ludicolo-CB74e8ux.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/lumineon.glb":()=>J(()=>import(`./lumineon-DU9KUfZx.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/luxray.glb":()=>J(()=>import(`./luxray-bJq29MSY.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mabosstiff.glb":()=>J(()=>import(`./mabosstiff-BwFjSObB.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/magby.glb":()=>J(()=>import(`./magby-Dqg3on00.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/magmortar.glb":()=>J(()=>import(`./magmortar-CrBp89LT.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/magnemite.glb":()=>J(()=>import(`./magnemite-BSZMr3E_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/magnezone.glb":()=>J(()=>import(`./magnezone-CT61-mLh.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/makuhita.glb":()=>J(()=>import(`./makuhita-BMeLzR2U.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mamoswine.glb":()=>J(()=>import(`./mamoswine-DH32-KHp.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/manectric.glb":()=>J(()=>import(`./manectric-Do5YvjE7.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/marowak.glb":()=>J(()=>import(`./marowak-emIe2FOU.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/maschiff.glb":()=>J(()=>import(`./maschiff-9fMBaf64.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/meganium.glb":()=>J(()=>import(`./meganium-YY-16wdb.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/meowscarada.glb":()=>J(()=>import(`./meowscarada-DlXfnPNc.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/metagross.glb":()=>J(()=>import(`./metagross-BVS09C62.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mienfoo.glb":()=>J(()=>import(`./mienfoo-DeDb5SaW.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mienshao.glb":()=>J(()=>import(`./mienshao-Blk4jH70.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mightyena.glb":()=>J(()=>import(`./mightyena-DLmIKdwo.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/milotic.glb":()=>J(()=>import(`./milotic-CBYMAmsd.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mimikyu.glb":()=>J(()=>import(`./mimikyu-BGmrKN1e.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/minior-meteor-form.glb":()=>J(()=>import(`./minior-meteor-form-BNXaOVrT.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/minun.glb":()=>J(()=>import(`./minun-CXh0WAMk.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/misdreavus.glb":()=>J(()=>import(`./misdreavus-B3oRcltr.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mismagius.glb":()=>J(()=>import(`./mismagius-CGuwYx-K.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/morpeko.glb":()=>J(()=>import(`./morpeko-3Y6YTzfg.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mothim.glb":()=>J(()=>import(`./mothim-DWLu2a_e.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mudbray.glb":()=>J(()=>import(`./mudbray-SyVO6MEu.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mudkip.glb":()=>J(()=>import(`./mudkip-DFPUGsu2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/mudsdale.glb":()=>J(()=>import(`./mudsdale-ChONb9ts.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/nickit.glb":()=>J(()=>import(`./nickit-Dra8b_Q-.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/nidoking.glb":()=>J(()=>import(`./nidoking-Tp62IPzU.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/nidoqueen.glb":()=>J(()=>import(`./nidoqueen-DfFJP8d_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/nidoranf.glb":()=>J(()=>import(`./nidoranf-Dl7F7doz.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/nidoranm.glb":()=>J(()=>import(`./nidoranm-DfYm92Jq.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/nincada.glb":()=>J(()=>import(`./nincada-DGIgsXbj.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ninetales.glb":()=>J(()=>import(`./ninetales-Dt4fAeTH.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ninjask.glb":()=>J(()=>import(`./ninjask-B8pU9vCv.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/noibat.glb":()=>J(()=>import(`./noibat-bAK-1ag9.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/noivern.glb":()=>J(()=>import(`./noivern-JlS22LwO.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/nosepass.glb":()=>J(()=>import(`./nosepass-DlFSJ2KQ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/numel.glb":()=>J(()=>import(`./numel-TA2qxkM3.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/oddish.glb":()=>J(()=>import(`./oddish-DrgVMuaP.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/onix.glb":()=>J(()=>import(`./onix-LfHF7a96.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/orthworm.glb":()=>J(()=>import(`./orthworm-BoQxfD_e.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/palafin.glb":()=>J(()=>import(`./palafin-Bg_7t27L.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/palossand.glb":()=>J(()=>import(`./palossand-CBNEr4JK.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pancham.glb":()=>J(()=>import(`./pancham-VWYoMFYB.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pangoro.glb":()=>J(()=>import(`./pangoro-Cu8SIyn2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/paras.glb":()=>J(()=>import(`./paras-NYs847DK.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/parasect.glb":()=>J(()=>import(`./parasect-CWbQq5fR.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pawniard.glb":()=>J(()=>import(`./pawniard-Dhy4UQ3T.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pelipper.glb":()=>J(()=>import(`./pelipper-lq_adBIM.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/phanpy.glb":()=>J(()=>import(`./phanpy-CC9nMCi3.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/phantump.glb":()=>J(()=>import(`./phantump-ADHMKV1I.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pichu.glb":()=>J(()=>import(`./pichu-BoQ4bmM2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pidove.glb":()=>J(()=>import(`./pidove-5NvIl1Pi.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pincurchin.glb":()=>J(()=>import(`./pincurchin-DuoPn6uG.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/piplup.glb":()=>J(()=>import(`./piplup-DDT8FlnN.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/plusle.glb":()=>J(()=>import(`./plusle-BlCCjQ1A.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/poltchageist.glb":()=>J(()=>import(`./poltchageist-ehfQijRi.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/poochyena.glb":()=>J(()=>import(`./poochyena-Ct7wphe6.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/probopass.glb":()=>J(()=>import(`./probopass-CnFckTU7.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pumpkaboo.glb":()=>J(()=>import(`./pumpkaboo-B7n1vEYZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/pyroar.glb":()=>J(()=>import(`./pyroar-dfX7byOz.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/quagsire.glb":()=>J(()=>import(`./quagsire-pWRAm4g4.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/qwilfish.glb":()=>J(()=>import(`./qwilfish-DGeewouc.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/raichu-alolan.glb":()=>J(()=>import(`./raichu-alolan-BVOn-VEm.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/raichu.glb":()=>J(()=>import(`./raichu-C2eEQPnu.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ralts.glb":()=>J(()=>import(`./ralts-BIE8FyzI.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/raticate.glb":()=>J(()=>import(`./raticate-HH_eItuR.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/rattata.glb":()=>J(()=>import(`./rattata-CVPEcN2K.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/revavroom.glb":()=>J(()=>import(`./revavroom-CAUS726Q.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/ribombee.glb":()=>J(()=>import(`./ribombee-C37OAG2V.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/riolu.glb":()=>J(()=>import(`./riolu-BrYUWPn3.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/rookidee.glb":()=>J(()=>import(`./rookidee-MT7yqSHW.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/rotom.glb":()=>J(()=>import(`./rotom-DjRSpn6i.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/rowlet.glb":()=>J(()=>import(`./rowlet-8FqLyJ5H.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sableye.glb":()=>J(()=>import(`./sableye-C26fmY4o.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/salandit.glb":()=>J(()=>import(`./salandit-Dd8WqWRy.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/salazzle.glb":()=>J(()=>import(`./salazzle-DEUWQF2L.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sandaconda.glb":()=>J(()=>import(`./sandaconda-BMH-pDGE.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sandile.glb":()=>J(()=>import(`./sandile-2AMQ2kc_.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sandshrew.glb":()=>J(()=>import(`./sandshrew-CzrqSOkU.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sandslash.glb":()=>J(()=>import(`./sandslash-cr22TGOZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sandygast.glb":()=>J(()=>import(`./sandygast-DRiUCOZj.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sawk.glb":()=>J(()=>import(`./sawk-DNMA55yk.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/scizor.glb":()=>J(()=>import(`./scizor-CPjd82QN.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/scovillain.glb":()=>J(()=>import(`./scovillain-CVYTH8vT.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/scrafty.glb":()=>J(()=>import(`./scrafty-CM-JWJcE.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/scraggy.glb":()=>J(()=>import(`./scraggy-CGQ2Uvon.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/scyther.glb":()=>J(()=>import(`./scyther-Cs6LlG5A.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/seedot.glb":()=>J(()=>import(`./seedot-CyeJsnx2.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/seviper.glb":()=>J(()=>import(`./seviper-uvxUcUnp.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sharpedo.glb":()=>J(()=>import(`./sharpedo-DNvg--e7.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/shedinja.glb":()=>J(()=>import(`./shedinja-4_yhz4SY.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/shieldon.glb":()=>J(()=>import(`./shieldon-BWf0Yrcv.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/shiftry.glb":()=>J(()=>import(`./shiftry-B9oPpNpd.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/shinx.glb":()=>J(()=>import(`./shinx-C9soq5qM.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/shroomish.glb":()=>J(()=>import(`./shroomish-DtyBkGgf.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/silicobra.glb":()=>J(()=>import(`./silicobra-EpQEsbOG.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sinistcha.glb":()=>J(()=>import(`./sinistcha-B2c4TgzF.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sizzlipede.glb":()=>J(()=>import(`./sizzlipede-U39NdTRN.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/skrelp.glb":()=>J(()=>import(`./skrelp-upS1tO21.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/skuntank.glb":()=>J(()=>import(`./skuntank-fVgHIytU.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/slowbro.glb":()=>J(()=>import(`./slowbro-C-pjMkd7.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/slowking.glb":()=>J(()=>import(`./slowking-BiiQOm3y.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/slowpoke.glb":()=>J(()=>import(`./slowpoke-BuX00j2A.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/smoochum.glb":()=>J(()=>import(`./smoochum-CHu56xcj.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sneasel.glb":()=>J(()=>import(`./sneasel-abOHxDi-.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/snorunt.glb":()=>J(()=>import(`./snorunt-CnvycteB.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/snover.glb":()=>J(()=>import(`./snover-BmToUE2P.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/spidops.glb":()=>J(()=>import(`./spidops-xbB4YAYc.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/spinarak.glb":()=>J(()=>import(`./spinarak-3pA7uN2v.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/spoink.glb":()=>J(()=>import(`./spoink-CmfGPQX0.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sprigatito.glb":()=>J(()=>import(`./sprigatito-DxRZWYBO.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/squirtle.glb":()=>J(()=>import(`./squirtle-C_cnqgGI.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/stantler.glb":()=>J(()=>import(`./stantler-Dw_IAvVd.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/steelix.glb":()=>J(()=>import(`./steelix-C8IroXfL.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/stunfisk.glb":()=>J(()=>import(`./stunfisk-B3KbEc3T.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/stunky.glb":()=>J(()=>import(`./stunky-B-bxjRLQ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/swablu.glb":()=>J(()=>import(`./swablu-A9YABlME.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/swampert.glb":()=>J(()=>import(`./swampert-KGChzBEl.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/swinub.glb":()=>J(()=>import(`./swinub-CI8_sSGj.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/sylveon.glb":()=>J(()=>import(`./sylveon-Bj4s8UW-.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/tadbulb.glb":()=>J(()=>import(`./tadbulb-DskrUi5a.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/talonflame.glb":()=>J(()=>import(`./talonflame-DhiAYkEW.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/tarountula.glb":()=>J(()=>import(`./tarountula-GY0CKuw5.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/tatsugiri.glb":()=>J(()=>import(`./tatsugiri-DV_jZ7Bq.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/tepig.glb":()=>J(()=>import(`./tepig-CQSYwart.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/thievul.glb":()=>J(()=>import(`./thievul-ta1XrVwN.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/toedscool.glb":()=>J(()=>import(`./toedscool-DoiIHmrY.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/toedscruel.glb":()=>J(()=>import(`./toedscruel-DAb_IAOJ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/torchic.glb":()=>J(()=>import(`./torchic-BVgNzJAz.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/torterra.glb":()=>J(()=>import(`./torterra-BZ9M5Vpa.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/totodile.glb":()=>J(()=>import(`./totodile-b_4k4N5F.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/toxel.glb":()=>J(()=>import(`./toxel-BbvBy2iF.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/toxicroak.glb":()=>J(()=>import(`./toxicroak-Dhz2tZGT.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/toxtricity.glb":()=>J(()=>import(`./toxtricity-E8GbdYPM.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/trevenant.glb":()=>J(()=>import(`./trevenant-BrQSRNC9.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/turtonator.glb":()=>J(()=>import(`./turtonator-BhmAtpvq.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/turtwig.glb":()=>J(()=>import(`./turtwig-CQcfuv-j.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/tyranitar.glb":()=>J(()=>import(`./tyranitar-C9uANDRu.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/tyrantrum.glb":()=>J(()=>import(`./tyrantrum-d3V2GvbE.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/tyrunt.glb":()=>J(()=>import(`./tyrunt-DSJb0Tba.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/umbreon.glb":()=>J(()=>import(`./umbreon-DIUXmV9X.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/unfezant.glb":()=>J(()=>import(`./unfezant-DaTlnZFZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/vanillite.glb":()=>J(()=>import(`./vanillite-C4fX8U8T.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/vanilluxe.glb":()=>J(()=>import(`./vanilluxe-BN80_PVb.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/vaporeon.glb":()=>J(()=>import(`./vaporeon-ViwTcBz9.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/varoom.glb":()=>J(()=>import(`./varoom-CPwMNQEd.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/venusaur.glb":()=>J(()=>import(`./venusaur-CR6DzFlL.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/vileplume.glb":()=>J(()=>import(`./vileplume-Jwi0HBCW.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/voltorb.glb":()=>J(()=>import(`./voltorb-PaRhzbHJ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/vulpix.glb":()=>J(()=>import(`./vulpix-DlEGcsEQ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wailmer.glb":()=>J(()=>import(`./wailmer-CUnsZe-y.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wailord.glb":()=>J(()=>import(`./wailord-uHyWSFmZ.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wattrel.glb":()=>J(()=>import(`./wattrel-owek0ABe.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/weavile.glb":()=>J(()=>import(`./weavile-BAHWLhnm.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/whimsicott.glb":()=>J(()=>import(`./whimsicott-DvGT7geU.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/whiscash.glb":()=>J(()=>import(`./whiscash-CuZJYMiW.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wigglytuff.glb":()=>J(()=>import(`./wigglytuff-PE64m0mc.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wingull.glb":()=>J(()=>import(`./wingull-Ujxu6AlG.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wishiwashi.glb":()=>J(()=>import(`./wishiwashi-C0NmgHQz.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wooper.glb":()=>J(()=>import(`./wooper-DLlz4DmT.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wormadam.glb":()=>J(()=>import(`./wormadam-DGeHYASq.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wurmple.glb":()=>J(()=>import(`./wurmple-AldtLEox.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/wyrdeer.glb":()=>J(()=>import(`./wyrdeer-DhYLR1yy.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/zoroark.glb":()=>J(()=>import(`./zoroark-BrredS4P.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/zorua.glb":()=>J(()=>import(`./zorua-CEcaPrcu.js`).then(e=>e.default),[],import.meta.url),"../../assets/cobblemon/zubat.glb":()=>J(()=>import(`./zubat-C-95X-tp.js`).then(e=>e.default),[],import.meta.url)}),In=new Map(tt.especes.map(e=>[e.nom,e])),Ln=new Map,Rn=e=>e?In.get(e):void 0;function zn(e){let t=In.get(e);return t?(Ln.has(e)||Ln.set(e,Promise.resolve().then(()=>Fn[`../../assets/cobblemon/${t.fichier}`]()).then(e=>new Lt().loadAsync(e)).then(e=>({...e,entree:t})).catch(t=>{throw Ln.delete(e),t})),Ln.get(e)):Promise.reject(Error(`${e} : pas de modèle 3D`))}function Bn(){for(let e of Ln.values())e.then(({scene:e})=>e.traverse(e=>{for(let t of[e.geometry,e.material?.map,e.material?.emissiveMap,e.material])t?.dispose()}),()=>{});Ln.clear()}function Vn(e,t){let n=-1/0;return e.traverseVisible(e=>{if(!e.isMesh)return;let{min:r,max:i}=e.geometry.boundingBox??(e.geometry.computeBoundingBox(),e.geometry.boundingBox),a=e.matrixWorld.elements,o=t*a[13]-a[14];for(let[e,n]of[`x`,`y`,`z`].entries()){let s=t*a[4*e+1]-a[4*e+2];o+=Math.max(s*r[n],s*i[n])}n=Math.max(n,o)}),n}function Hn(e,t){let{milieu:n,repos:r,cachees:i}=t.entree,a=t.scene.clone(!0);for(let t of i){let n=a.getObjectByName(e.PropertyBinding.sanitizeNodeName(t));n&&(n.visible=!1)}let o=t.animations.find(e=>e.name===r),s=new e.AnimationMixer(a),c=-1/0,l=new e.Box3,u=new e.Box3,d=a.clone(!0);o&&s.clipAction(o).play();for(let e=0;e<(o?4:1);e++)o&&s.setTime(o.duration*e/4),a.updateMatrixWorld(!0),a.traverseVisible(e=>{e.isMesh&&(e.geometry.boundingBox??e.geometry.computeBoundingBox(),l.union(u.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld)),c=Math.max(c,X.pokemon.pente*u.max.y-u.min.z))});let f=-1/0;for(let e=0;e<(o?16:1);e++)o&&(s.setTime(o.duration*e/16),a.updateMatrixWorld(!0)),f=Math.max(f,Vn(a,X.pokemon.pente));o&&s.setTime(0);let p=l.getSize(new e.Vector3),m=l.getCenter(new e.Vector3),h=Math.min(X.pokemon.size/Math.max(p.x,p.y,p.z),X.pokemon.masse/Math.cbrt(p.x*p.y*p.z));a.scale.multiplyScalar(h),a.position.set(-m.x*h,-l.min.y*h,-m.z*h),p.multiplyScalar(h);let g=n===`sol`?Math.max(0,l.min.y*h):X.pokemon.height[n],_=Math.min(g,Math.max(.25,2.05-p.y));return{modele:a,mixer:s,clip:o,base:d,size:p,hauteur:_,tete:f*h+m.z*h+X.pokemon.pente*(_-l.min.y*h),fond:c*h+m.z*h+X.pokemon.pente*(_-l.min.y*h)}}var Un={menace:[`angry`,`cry`],touche:[`recoil`,`hurt`],fete:[`happy`,`cry`]},Wn=(e,t)=>[`${{air:`air`,eau:`water`,sol:`ground`}[t]}_faint`,`battle_faint`,`faint`,`ground_faint`].find(t=>e.includes(t)),Gn=new URL(`original-badge-1-TkXfKAE_.png`,import.meta.url).href;async function Kn(e){let t=await new We().loadAsync(e);return t.colorSpace=Ne,t}var qn=()=>Promise.all([ht,K,Gn].map(Kn));function Jn(e,t){let n=new x;function r(e,t){return[[-.45*e,-.94*t],[0,-t],[.45*e,-.94*t],[e,-.72*t],[e,.7*t],[.35*e,.95*t],[0,t],[-.35*e,.95*t],[-e,.7*t],[-e,-.72*t]]}e.wash(n,0,.24,.06,2.1,3.8,e.shadow),e.plate(n,r(.71,1.27),.32,.19,e.black,.048,.15),e.plate(n,r(.644,1.19),.4,.11,e.silver,.041,.14),e.plate(n,r(.61,1.16),.45,.08,e.violet,.032,.14),e.plate(n,r(.554,1.07),.475,.045,e.neon,.014,.1);let i=Mt(r(.54,1.045),.1),a=new Le(i),o=a.attributes.position;for(let e=0;e<o.count;e++)a.attributes.uv.setXY(e,o.getX(e)/1.08+.5,o.getY(e)/2.09+.5);return n.userData.face=new I({map:t}),e.mesh(n,a.rotateX(-Math.PI/2),n.userData.face,0,.482),e.wash(n,0,.49,0,1.65,2.7,e.soft(0xb8ade0,.12)),Ft(n),n}function Yn(e){let t=new x,n=e.metal(0xd60031,.19,.28),r=e.metal(0xf6f1ff,.255,.35);e.mesh(t,new V(.97,32,20),e.black);for(let i of[-1,1]){let a=e.mesh(t,new V(1,32,12,0,jt,0,1.48),i===1?n:r);i<0&&(a.rotation.x=Math.PI)}for(let[n,r,i]of[[.284,.965,e.black],[.203,1.012,e.chrome],[.146,1.061,e.white]]){let a=e.cylinder(t,n,.067,0,i);a.rotation.x=Math.PI/2,a.position.z=r}return t.rotation.x=-.96,t}function Xn(e){let t=new x;e.wash(t,0,.235,.11,3.8,2.15,e.shadow),e.plate(t,Z(1.13,.53,.31),.31,.13,e.black,.052,.095),e.plate(t,Z(1.08,.48,.28),.365,.08,e.silver,.02,.08),e.plate(t,Z(1.065,.47,.29),.412,.065,e.dark,.02,.07);for(let n of[-.61,0,.61]){let r=new x;r.position.x=n,t.add(r),e.cylinder(r,.306,.02,.42,e.black),e.ring(r,.28,.014,.437,e.violet),e.wash(r,0,.455,.072,.85,.85,e.shadow);let i=Yn(e);i.scale.setScalar(.288),i.position.y=.69,r.add(i)}return e.strip(t,0,.419,.414,.55,0,!1,.031),Ft(t),t}var Zn=.425;function Qn(e){let t=new x,n=e=>Z(.77-e,.52-e,.32-e*.6);e.wash(t,0,.235,.08,2.5,1.9,e.shadow),e.plate(t,n(0),.32,.14,e.black,.05,.095),e.plate(t,n(.03),.385,.08,e.silver,.02,.085),e.plate(t,n(.085),.4,.05,e.black,.012,.08),e.plate(t,n(.115),.412,.03,e.unlit(6112135),0,.076),e.plate(t,n(.13),.421,.03,e.metal(723474,.3,.2),0,.074);let r=e.unlit(6970006);e.ring(t,.3,.007,.421,e.unlit(0x9f7ce0)),e.ring(t,.085,.012,.421,r);for(let n of[-1,1]){e.plate(t,Z(.09,.007,.003).map(([e,t])=>[e+n*.195,t]),Zn,.004,r,0,.002);let i=Z(.12,.016,.012).map(([e,t])=>[e,t+n*.375]);e.plate(t,i,.429,.008,e.unlit(0xa877f2),0,.006)}return e.wash(t,0,.431,0,1.15,1.05,e.soft(9391615,.2)),Ft(t),t}var $n=13,er=6.63,tr={or:{vif:[1,.8,.47],nappe:[.63,.36,1],force:1,poussiere:1},argent:{vif:[.7,.82,1],nappe:[.27,.42,.8],force:.62,poussiere:0}},nr=`varying vec2 vPlan;void main(){vPlan=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,rr=`uniform float presence,convergence,front,eclat,filant,poussiere,force,temps;uniform vec3 vif,nappe;varying vec2 vPlan;
float hasard(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// un arc d'ellipse : distance signée (positive au-dehors), puis où l'on est le long de l'arc
vec2 arc(vec2 p,vec2 c,vec2 r,float a,float b){vec2 q=(p-c)/r;float l=length(q);return vec2((l-1.)*l/max(length(q/r),1e-4),(degrees(atan(q.y,q.x))-a)/(b-a));}
float effile(float u,float crete){return u<=0.||u>=1. ? 0. : pow(sin(1.5708*(u<crete ? u/crete : (1.-u)/(1.-crete))),2.);}
// une nappe de lumière : un bord net, l'autre qui se fond
float voile(vec2 a,float crete,float fin,float fondu){float v=effile(a.y,crete);return v*(exp(-pow(a.x/(fin*(.3+v)),2.))+.5*exp(-abs(a.x)/(fondu*(.35+v)))*step(a.x,0.)+.12*exp(-abs(a.x)/fondu));}
// un trait de lumière qui court le long d'un arc, de son bout vers le losange
float court(vec2 a,float tete){float d=tete-a.y;return exp(-pow(a.x/.014,2.))*(d>0. ? exp(-d/.3) : exp(-pow(d/.02,2.)))*smoothstep(0.,.12,a.y)*step(a.y,1.);}
float grains(vec2 p,float cote,float pas){
  float serre=fwidth(p.x)/max(fwidth(p.y),1e-5);                                   // debout, la dalle est étirée : les grains restent ronds
  p+=vec2(.05*sin(temps*.21+pas),temps*.045);vec2 g=floor(p/cote),f=p/cote-g;float n=hasard(g+pas);
  vec2 o=.25+.5*vec2(hasard(g+pas+3.1),hasard(g+pas+7.7));
  vec2 d=(f-o)*vec2(1./max(serre,1.),1.);
  return step(.62,n)*exp(-dot(d,d)*cote*cote/(.00005+.00013*hasard(g+pas+1.7)))*(.35+.65*pow(.5+.5*sin(temps*(.5+n)+n*40.),2.));
}
void main(){
  vec2 p=vPlan,m=vec2(abs(p.x),p.y);
  float bord=length(p/vec2(${$n/2},${er/2})),o=.05*sin(temps*.42),o2=.05*sin(temps*.33+2.);
  vec2 e=m-vec2(2.4*(1.-convergence),0.);                                          // les nappes arrivent des deux bords
  float n=voile(arc(e,vec2(3.3,-2.2+o),vec2(3.4,3.1),84.,20.),.62,.016,.3)
    +.75*voile(arc(e,vec2(3.5,-4.75+o2),vec2(3.3,3.),92.,28.),.6,.014,.26)
    +.45*voile(arc(e,vec2(3.2,-2.2+o2),vec2(3.86,3.5),74.,16.),.5,.008,.16)
    +.5*voile(arc(e,vec2(0.,6.75-o),vec2(9.,5.35),-46.,-80.),.4,.01,.2);
  float vague=exp(-pow((bord-front)/.16,2.))*eclat;                               // l'impulsion passe du cadre aux courbes, vers le centre
  float lueur=.8+.2*sin(temps*.6-m.x*1.3);
  float f=court(arc(m,vec2(0.,4.35),vec2(6.5,6.1),-22.,-90.),filant)+.8*court(arc(m,vec2(0.,-5.6),vec2(7.4,3.85),44.,90.),filant);
  // le sol : une trame en perspective, à peine lisible
  float z=p.y-.55,k=1./max(z,.02);vec2 t=vec2(p.x*k*1.1,k*2.6),b=abs(fract(t)-.5)/max(fwidth(t),1e-4);
  float trame=(1.-min(min(b.x,b.y),1.))*smoothstep(.35,1.4,z)*smoothstep(1.02,.5,bord)*.07;
  vec2 cote=(m-vec2(5.6,.5))/vec2(2.2,2.2),sol=(p-vec2(0.,1.3))/vec2(4.2,.8);
  vec3 c=(mix(nappe,vec3(.92,.86,1.),smoothstep(.75,1.7,n)*.6)*n*1.35*lueur*(.7+.3*force)+nappe*(trame+.11*exp(-dot(cote,cote))+.1*exp(-dot(sol,sol))))*convergence
    +vif*(vague*(n*1.3+.035)+f*1.5+.05*convergence*exp(-dot((p-vec2(0.,-.95))/vec2(3.4,1.),(p-vec2(0.,-.95))/vec2(3.4,1.))))*force
    +vif*(grains(p,.62,0.)+.7*grains(p*1.0+vec2(4.,9.),.41,19.))*poussiere*smoothstep(1.,.6,bord)*1.15;
  gl_FragColor=vec4(c*presence,.3*presence);
}`,ir=`uniform float presence,tete,impulsion,braise,force,temps;uniform vec3 vif;varying vec2 vPlan;varying vec2 vLieu;
float passe(float x){return x>0. ? exp(-x/.3) : exp(-pow(x/.025,2.));}
void main(){
  float o=vLieu.x,s=vLieu.y,trait=1.5*exp(-pow((o-.05)/.026,2.))+1.1*exp(-pow((o-.505)/.02,2.))+.5*exp(-abs(o-.05)/.13)*(o>.05 ? .35 : 1.);
  float nacre=smoothstep(.56,.64,o)*smoothstep(1.34,.7,o);                        // le blanc du cadre en prend le reflet
  // ensuite, une braise ; de loin en loin, une lueur refait le tour
  float i=passe(tete-s)*impulsion+braise*(.13+.42*passe(fract(temps/9.)*2.4-s-.05));
  i*=force*presence;gl_FragColor=vec4(vif*(trait+.42*nacre)*i,min(1.,(.8*trait+.4*nacre)*i));   // opaque où elle est vive : l'or ne vire pas au rose sur la bande violette
}`;function ar(e){let t=t=>{let n=Mt(e(t),.23).getPoints(6).map(e=>[e.x,-e.y]);Math.hypot(n[0][0]-n.at(-1)[0],n[0][1]-n.at(-1)[1])<1e-6&&n.pop();let r=n.flatMap((e,t)=>{let r=n[(t+1)%n.length];return e[0]*r[0]<0?[e,[0,(e[1]+r[1])/2]]:[e]}),i=r.findIndex(([e,t])=>!e&&t<0);return[...r.slice(i),...r.slice(0,i)]},n=[[-.5,.012],[.1,.03],[.25,.176],[.54,.18],[.57,.242],[1.34,.242]].map(([e,n])=>({retrait:e,y:n,p:t(e)})),r=n.length,i=n[0].p,a=i.length,s=[],c=[],l=[],u=i.map((e,t)=>Math.hypot(e[0]-i[(t+1)%a][0],e[1]-i[(t+1)%a][1])),d=u.reduce((e,t)=>e+t);for(let e=0,t=0;e<a;t+=u[e++]/d)for(let{p:r,retrait:i,y:a}of n)c.push(r[e][0],a,r[e][1]),s.push(i,1-2*Math.min(t,1-t));for(let e=0;e<a;e++)for(let t=0;t<r-1;t++){let n=r*e+t,i=r*((e+1)%a)+t;l.push(n,i,n+1,i,i+1,n+1)}let f=new o;return f.setAttribute(`position`,new y(c,3)),f.setAttribute(`lieu`,new y(s,2)),f.setIndex(l),f}function or(e){let t=Object.fromEntries([`presence`,`convergence`,`front`,`eclat`,`filant`,`poussiere`,`force`,`temps`,`tete`,`impulsion`,`braise`].map(e=>[e,{value:0}]));t.vif={value:new d},t.nappe={value:new d};let n=(e,n,r=0)=>new Pe({uniforms:t,vertexShader:e,fragmentShader:n,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,side:r}),r=new F(new Se($n,er).rotateX(-Math.PI/2),n(nr,rr));r.renderOrder=4,r.position.y=.012;let i=new F(ar(e),n(`attribute vec2 lieu;varying vec2 vLieu;varying vec2 vPlan;void main(){vLieu=lieu;vPlan=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,ir,2));i.renderOrder=5;let a=new x;a.add(r,i);let o=!1;return{groupe:a,regle:e=>{if(a.visible=!o||!!e&&e.presence>0,o=!0,t.presence.value=0,!e)return;let{vif:n,nappe:r,force:i,poussiere:s}=tr[e.ton];for(let n of[`presence`,`convergence`,`front`,`eclat`,`filant`,`temps`,`tete`,`impulsion`,`braise`])t[n].value=e[n];t.vif.value.setRGB(...n),t.nappe.value.setRGB(...r),t.force.value=i,t.poussiere.value=s*e.poussiere}}}var sr=16,cr=13,lr=6.63,ur=(e,t,n,r,i,a)=>o=>{let s=(i+(a-i)*o)*Math.PI/180;return[e+n*Math.cos(s),t+r*Math.sin(s)]},dr=[-1,1].flatMap(e=>{let t=t=>n=>{let[r,i]=t(n);return[r*e,i]};return[{de:t(ur(0,-.05,2.28,2.72,-74,12)),large:.075,force:1,crete:.3},{de:t(ur(.1,.05,2.42,2.62,-4,72)),large:.05,force:.85,crete:.62},{de:t(ur(-.16,0,2.62,2.86,-60,54)),large:.016,force:.42,crete:.4},{de:t(ur(0,-3.3,2.28,.86,16,84)),large:.08,force:.95,crete:.2},{de:t(ur(-.3,.1,5.9,2.95,-58,-6)),large:.018,force:.36,crete:.45},{de:t(ur(-.2,-.2,5.7,2.95,14,66)),large:.024,force:.46,crete:.55},{de:t(ur(-.6,-.5,5.4,3.02,24,74)),large:.012,force:.28,crete:.5}]});function fr(e){let t=2048,n=Math.round(t*lr/cr),r=t/cr,i=document.createElement(`canvas`);i.width=t,i.height=n;let a=i.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,t,n),a.globalCompositeOperation=`lighten`,a.lineCap=`round`;for(let{de:e,large:t,force:n,crete:i}of dr)for(let o=0;o<160;o++){let s=(o+.5)/160,c=s<i?s/i:(1-s)/(1-i),l=Math.sin(c*Math.PI/2)**2,[u,d]=e(o/160),[f,p]=e((o+1)/160),m=Math.round(255*n*l);a.strokeStyle=`rgb(${m},${m},${m})`,a.lineWidth=Math.max(1.1,t*r*l*l),a.beginPath(),a.moveTo((u+cr/2)*r,(d+lr/2)*r),a.lineTo((f+cr/2)*r,(p+lr/2)*r),a.stroke()}let o=xt(G,t,n,e=>{let r=(r,a)=>{let o=document.createElement(`canvas`);o.width=t,o.height=n;let s=o.getContext(`2d`);a&&(s.filter=`blur(${a}px)`),s.drawImage(i,0,0),s.filter=`none`,s.globalCompositeOperation=`multiply`,s.fillStyle=r,s.fillRect(0,0,t,n),e.drawImage(o,0,0),e.globalCompositeOperation=`lighter`};r(`#f00`,0),r(`#0f0`,13)},!1);return o.anisotropy=e,o}function pr(e){let t=fr(e),n={map:{value:t},force:{value:1},teinte:{value:new d(0xa267ee)},origine:{value:0},rayon:{value:0},eclat:{value:0},pointe:{value:new U},vif:{value:0},onde:{value:0},etire:{value:1},filant:{value:0},trainee:{value:Array.from({length:sr},()=>new U)}},r=new Pe({uniforms:n,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`varying vec2 vUv;varying vec2 vPlan;void main(){vUv=uv;vPlan=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D map;uniform float force,origine,rayon,eclat,vif,onde,etire;uniform float filant;uniform vec2 pointe,trainee[${sr}];uniform vec3 teinte;varying vec2 vUv;varying vec2 vPlan;
void main(){
  vec2 c=texture2D(map,vUv).rg;
  float bord=smoothstep(1.05,.45,length(vPlan/vec2(${cr/2},${lr/2}))),voile=.38+.32*bord;   // la dalle prend un noir violet ; ses bords gardent leurs reflets
  vec3 repos=mix(vec3(.55,.3,.95),vec3(.86,.68,1.),c.r)*(c.r*.62+c.g*.75)*force+mix(vec3(.05,.043,.085),vec3(.078,.06,.135),bord)*voile;
  float d=length((vPlan-vec2(0.,origine))*vec2(.72,1.));
  float front=exp(-pow((d-rayon)/.75,2.))*eclat;
  float q=length((vPlan-pointe)*vec2(etire,1.));
  float point=(exp(-q*q/.005)+exp(-q*q/.5)*(c.r*1.1+c.g*.5))*vif+exp(-pow((q-.1-.42*onde)/.022,2.))*.5*vif*step(.001,onde);
  if(filant>0.)for(int i=1;i<${sr};i++){                                   // de sa queue à sa tête
    vec2 a=(vPlan-trainee[i-1])*vec2(etire,1.),b=(trainee[i]-trainee[i-1])*vec2(etire,1.);
    float h=clamp(dot(a,b)/max(dot(b,b),1e-6),0.,1.),s=length(a-b*h),k=(float(i-1)+h)/15.;
    point=max(point,exp(-s*s/.0012)*k*k*.8*filant);
  }
  gl_FragColor=vec4(repos+teinte*front*(c.r*.9+c.g*.9+.02)+vec3(.84,.68,1.)*point,voile);
}`});r.userData.map=t,r.map=t;let i=new F(new Se(cr,lr).rotateX(-Math.PI/2),r);i.position.y=-.004,i.renderOrder=-1;let a=new d(0xc08cff),o=null,s=null,l=(e,t)=>{let n=t.position,r=new W(e[0],e[1],.5).unproject(t).sub(n),a=i.getWorldPosition(new W).y;return i.worldToLocal(r.multiplyScalar((a-n.y)/r.y).add(n)).setY(0)},u=(e,t)=>{let n=l(e.de,t),r=l(e.vers,t),i=e=>Math.asin(Math.min(.94,Math.max(-.94,(e+.05)/2.72))),a=i(n.z),o=i(r.z),s=Math.min(.75,Math.abs(o-a)/2.5)*Math.sign(o-a),u=e=>{let t=Math.min(1,Math.max(0,(e+.07)/.28));return new W((.1*t+(2.28+.14*t)*Math.cos(e))*Math.sign(n.x),0,(2.72-.1*t)*Math.sin(e)-.05+.1*t)},d=a+s,f=o-s,p=Math.ceil(Math.abs(f-d)/.2),m=(e,t,n)=>new De(e,u(t),n).getPoints(5);return new c([...m(n,a+s/2,u(d)),...Array.from({length:Math.max(0,p-1)},(e,t)=>u(d+(f-d)*(t+1)/p)),...m(u(f),o-s/2,r).slice(+!p)],!1,`centripetal`)};return{plan:i,regle:(e,t,r,c,l,f)=>{let p=r?.avance??0,m=Math.sin(Math.PI*p);i.scale.x=t?1.9:1,n.force.value=(t?.42:1)*(1-.5*e)*(r?.baisse?1-r.force*m:1)*l.souffle*(1-(l.finale?l.finale.retrait*l.finale.presence:0)),n.eclat.value=r&&!r.baisse?r.force*m:0,n.rayon.value=.3+6*p;let h=l.impulsion&&lt(l.impulsion.ms,l.impulsion.retour);if(n.vif.value=h?.vif??0,n.onde.value=h?.onde??0,n.etire.value=i.scale.x,h){let e=(-68+(t?86:66)*h.lieu)*Math.PI/180;n.pointe.value.set(2.28*Math.cos(e)*(l.impulsion.bas?-1:1),2.72*Math.sin(e)-.05)}let g=l.flux&&Tt(l.flux.ms);if(n.filant.value=g?g.vif:0,g&&(o!==l.flux.trajet&&(o=l.flux.trajet,s=u(o,f)),n.trainee.value.forEach((e,t)=>{let n=s.getPointAt(g.queue+(g.tete-g.queue)*t/15);e.set(n.x,n.z)}),n.pointe.value.copy(n.trainee.value[15]),n.vif.value=g.vif,n.onde.value=0),l.finale){let{ton:e,front:t,eclat:r,presence:i}=l.finale,{vif:a,force:o}=tr[e];n.teinte.value.setRGB(...a),n.origine.value=-.3,n.rayon.value=4.9*t,n.eclat.value=1.25*r*o*i}else r&&(n.teinte.value.copy(r.camp===null?a:new d(c[r.camp])),n.origine.value=r.camp===null?0:r.camp?1.4:-1.4)}}}var mr=`
float pas(){vec2 e=fwidth(vDalle);return max(e.x,e.y);}                          // un pixel, sur la dalle
float franc(float x,float e){return smoothstep(-.75,.75,x/e);}                   // un bord franc, là où la forme change d'une case à l'autre ; e : un pixel, à son échelle
vec2 tourne(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,c*p.y-s*p.x);}
vec2 vise(){return cartes.zw-cartes.xy;}                                         // l'adversaire, vu de chacun des deux Pokémon
vec2 droit(){return (vDalle-(sens>0. ? cartes.xy : cartes.zw))*sens;}            // c.q sans les remous de la rencontre, qui tordraient lianes et éclairs
void couvre(float m,float devant){voile=max(voile,m);relief=max(relief,m>.004 ? devant : -1.);}   // une forme posée : devant dès son premier pixel, son bord se fond alors dans l'autre élément
`,hr=mr+`
const vec3 encre=vec3(.015,.075,.045),fonce=vec3(.03,.2,.09),vert=vec3(.1,.42,.1),tendre=vec3(.38,.72,.13),vif=vec3(.8,.95,.38);
// une feuille, de sa queue (y = 0) à sa pointe (y = 1), une moitié à l'ombre ; plis : de 0, vue par la tranche, à 1 ; e : un pixel ; eclat : son reflet et sa nervure
float feuille(inout vec3 col,vec2 p,float plis,float e,vec3 ombre,vec3 jour,float eclat){
  p.x=p.x/plis+.3*p.y*(1.-p.y);e/=plis;
  float y=clamp(p.y,0.,1.),d=1.05*sqrt(y)*(1.-y)-abs(p.x),m=franc(d+.03,e)*step(0.,p.y)*step(p.y,1.);
  vec3 f=mix(ombre,jour,franc(p.x,e));
  f=mix(f,mix(jour,vif,.45),franc(.035-abs(p.x-.13*(1.-y)-.02),e)*step(.18,y)*step(y,.72)*eclat);
  f=mix(f,encre,franc(.016-abs(p.x),e)*step(y,.85)*eclat);
  col=mix(col,mix(encre,f,franc(d-.035,e)),m);
  return m;
}
// un brin de liane autour de d = 0, de demi-largeur g : une face à l'ombre, une au jour, un reflet qui file ; son trait s'affine avec lui
void brin(inout vec3 col,float d,float g,float e,float file,float devant){
  if(g<.006)return;
  float x=d/g,k=e/g,m=franc(g+min(.03,g*.6)-abs(d),e);
  vec3 f=mix(fonce,vert,franc(.55-x,k));f=mix(f,tendre,franc(.12-x,k));float eclat=.22*smoothstep(.12,.45,abs(fract(file)-.5));f=mix(f,vif,franc(eclat-abs(x+.42),k)*step(.02,eclat));
  col=mix(col,mix(encre,f,franc(g-abs(d),e)),m);couvre(m,devant);
}
vec3 element(Champ c){
  c.q=droit();
  float e=pas(),r=length(c.q),u=atan(c.q.x,c.q.y),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),axe=atan(vise().x,vise().y);
  vec3 col=encre;voile=0.;relief=-.3;
  float loin=.5+6.6*c.n*c.n+3.*gagne,ligne=sens*(front*(bord+1.)+centre-(sens>0. ? cartes.y : cartes.w))+3.*gagne;   // ligne : où passe la rencontre, sans ses vagues ; lue au centre d'une feuille, elle ne la déforme pas
  // le sous-bois : de grandes feuilles sombres qui gagnent le terrain ; par-dessus, des feuilles vives que le souffle emporte vers l'adversaire et vers les côtés
  float masse=min(loin-r,c.f+.35+.5*gagne);
  for(int k=0;k<6;k++){
    float j=float(k),fond=step(j,1.5),pose=fond>0. ? 1.5-.25*j : 1.45+.2*mod(j,3.),cote=mod(j,2.)*2.-1.;
    vec2 cours=fond>0. ? vec2(cote*.12,.3) : vec2(cote*(j<3.5 ? 2.3 : .8),1.5+.3*j),glisse=cours*c.t-j*vec2(3.7,1.3),b=floor((c.q-glisse)/pose-.5);
    for(int n=0;n<4;n++){
      vec2 i=b+vec2(mod(float(n),2.),floor(float(n)*.5)),h=hasard(i+j*13.),o=(i+.5+(h-.5)*.35)*pose+glisse;   // o : sa place sur le terrain
      float nait=fond>0. ? smoothstep(0.,.9,min(loin-length(o),ligne-o.y+.5)) : smoothstep(-.3,.5,min(loin-length(o),ligne-o.y+1.3))*smoothstep(-.6,.5,o.x*cote+.6)*step(.5-.2*c.e,h.y);
      float taille=pose*(fond>0. ? 1.3 : .38+.22*h.x)*nait,a=atan(o.x*.5+cours.x*(1.-fond),fond>0. ? 1. : cours.y)+(h.y-.5)*1.1+.2*sin(c.t*1.7+h.x*6.3);
      if(taille<.05||dot(c.q-o,c.q-o)>.6*taille*taille)continue;
      float f=feuille(col,tourne(c.q-o,-a)/taille+vec2(0.,.45),fond>0. ? .95 : .35+.65*abs(sin(c.t*2.6+h.x*9.)),e/taille,fond>0. ? encre*(1.5+.5*j) : vert,fond>0. ? mix(encre,fonce,.55+.3*j) : mix(tendre,vif,.3*h.x),1.-fond);
      couvre(f,fond>0. ? .1 : .6);
    }
  }
  float plein=smoothstep(.25,.6,masse);col=mix(encre,col,voile);voile=max(voile,plein*.94);
  // les lianes : serrées à la sortie du Pokémon, elles s'ouvrent en gerbe sur tout le terrain puis se rabattent vers l'adversaire ; deux brins s'y enlacent, un troisième s'échappe
  for(int i=0;i<9;i++){
    float j=float(i),cote=mod(j,2.)*2.-1.;vec2 h=hasard(vec2(j*1.7,4.));
    float ouvre=1.95-.23*j+.12*h.x,tp=clamp(r/2.6,0.,1.),tl=clamp((r-1.8)/5.2,0.,1.),part=tp*tp*(3.-2.*tp),plie=tl*tl*(3.-2.*tl),a=axe*smoothstep(1.7,.2,ouvre)+cote*ouvre*(.45+.55*part-.24*plie),ecart=u-a;
    if(cos(ecart)<.1)continue;
    float bout=c.n*(.4+.6*c.n)*mix(4.3,8.4,smoothstep(.3,1.3,ouvre))*(.85+.25*h.y)+3.*gagne-1.6*perdu,reste=1.-r/max(bout,.01);
    if(reste<0.)continue;
    float onde=.95+.35*h.y,phase=r*onde+h.x*6.3-c.t*1.2,ample=(.2+.16*h.x)*smoothstep(0.,2.4,r);
    float pente=ample*onde*cos(phase)+cote*ouvre*r*(.55*6.*tp*(1.-tp)/2.6-.24*6.*tl*(1.-tl)/5.2),d=(r*sin(ecart)-ample*sin(phase))/sqrt(1.+pente*pente);
    float gros=(j<4.5 ? .125 : .085)*(.85+.5*h.x+.3*c.e)*min(1.,.35+.45*r)*min(1.,2.1*pow(reste,.8)),tresse=r*1.9+h.y*6.3-c.t*.7,enlace=(gros*.95+.02)*sin(tresse),dessus=.75+.02*j,file=r*.42+h.x-c.t*.35;
    // le brin qui s'échappe : il s'écarte en courbe et s'effile
    float br=1.3+1.7*h.y,z=clamp((r-br)/2.4,0.,1.),sens2=h.x>.5 ? 1. : -1.,fuite=2.4*(.62*z-.3*z*z);
    brin(col,(d-sens2*fuite)/sqrt(1.+.35*(1.-z)),step(br,r)*gros*.85*pow(1.-z,.75),e,file+.4,dessus);
    float k=floor(r/.85+h.x),rk=(k+.5-h.x)*.85,s=mod(k,2.)*2.-1.,taille=(.45+.22*hasard(vec2(k,j)).x)*smoothstep(.1,1.1,bout-rk)*step(.4,rk);
    if(taille>.05)couvre(feuille(col,tourne(vec2(d*s-gros*1.3,r-rk+.26),-.8-.15*sin(c.t*2.+k))/taille,.9,e/taille,vert,tendre,1.),dessus);   // au même plan que sa liane : l'autre élément les cache ensemble
    float ordre=cos(tresse)>0. ? 1. : -1.;   // qui passe devant, d'un croisement à l'autre
    for(float s=ordre;abs(s)<1.5;s-=2.*ordre)brin(col,d+s*enlace,gros*(.9-.1*s),e,file+.25*s,dessus);
  }
  // l'impact : feuilles et brins jaillissent du point de contact et se dispersent
  if(heurt>0.&&heurt<1.){
    vec2 o=vDalle-impact;float ici=carre(1.-heurt);
    for(int i=0;i<20;i++){
      float j=float(i);vec2 h=hasard(vec2(j*2.3+1.,j*1.1+6.));
      float an=(j+h.x*.8)*.3142,taille=(.55+.5*h.y)*(1.-heurt*heurt)*smoothstep(0.,.05,heurt),brin=step(.68,h.x);
      vec2 p=tourne(o,an)-vec2(0.,.5+(.9+3.2*h.y)*(1.-ici));
      if(dot(p,p)>.8*taille*taille)continue;
      p=tourne(p,(h.x-.5)*7.*heurt)/max(taille,.01)+vec2(0.,.4);
      float f=feuille(col,p*vec2(1.+3.*brin,1.),.45+.55*abs(cos(heurt*7.+j)),e/max(taille,.01)*(1.+brin),mix(vert,tendre,.4),mix(tendre,vif,.35+.5*h.x),1.)*step(.03,taille);
      couvre(f,1.);
    }
  }
  return col;
}`,gr=[[.334,.2076],[.8576,.9516],[.3812,.8799],[.9048,.9925]],_r=(e,t,{heurt:n,tension:r})=>e+(t?-3:3)+.55*(1-(1-n)**3)-.1*r,vr=(e,t,n)=>{let r=_r(e,t,n);return gr.map(([e,t],n)=>Math.floor(r*(4.2+1.6*t)+e*9+.45*Math.sin(r*3.1+n*2)))},yr=mr+`
const vec2 troncs[4]=vec2[4](${gr.map(([e,t])=>`vec2(${e.toFixed(4)},${t.toFixed(4)})`)});
const vec3 nuit=vec3(.028,.022,.05),brule=vec3(.3,.1,.015),ambre=vec3(.96,.5,.05),or=vec3(1.,.79,.16),blanc=vec3(1.,.97,.8);
// une ligne brisée, de −1 à 1, et sa pente : ses angles tombent irrégulièrement, un par unité de s
vec2 brise(float s,float k){
  float i=floor(s);vec2 a=hasard(vec2(i,k)),b;
  if(s<i+.65*a.y){b=a;i-=1.;a=hasard(vec2(i,k));}else b=hasard(vec2(i+1.,k));
  float debut=i+.65*a.y,pente=2.*(b.x-a.x)/(1.+.65*(b.y-a.y));
  return vec2(a.x*2.-1.+pente*(s-debut),pente);
}
// peint un éclair autour de d = 0, de demi-largeur g : cœur blanc, or, bord d'ambre, un trait brûlé très fin
void eclair(inout vec3 col,inout float pose,float d,float g,float e,float devant){
  if(g<.004)return;
  float x=abs(d),m=franc(g+min(.022,g*.5)-x,e);
  vec3 f=mix(ambre,or,franc(g*.74-x,e));f=mix(f,blanc,franc(g*.4-x,e));
  col=mix(col,mix(brule,f,franc(g-x,e)),m);pose=max(pose,m);if(m>.004)relief=max(relief,devant);
}
// des étincelles effilées, qui filent en s'éloignant de o ; dense : de 0 à 1
void etincelles(inout vec3 col,inout float pose,vec2 q,float maille,float avance,float dense,float e){
  float r=length(q),secteurs=23.,u=(atan(q.x,q.y)*.15915+.5)*secteurs,rang=(r-avance*(.7+.6*hasard(vec2(floor(u),4.)).x))/maille+hasard(vec2(floor(u),8.)).x;
  vec2 n=vec2(floor(u),floor(rang)),h=hasard(n+7.);
  if(h.y>dense*(.4+.22*r))return;
  vec2 p=vec2((fract(u)-.5-.6*(h.x-.5))*6.2832*r/secteurs,(fract(rang)-.5)*maille);
  float l=maille*(.1+.3*h.x*h.x),g=.026*(.5+h.x)*(1.-abs(p.y)/l),m=franc(g-abs(p.x),e)*step(abs(p.y),l);
  col=mix(col,mix(ambre,or,step(.4,h.x)),m);pose=max(pose,m);if(m>.004)relief=max(relief,.9);
}
vec3 element(Champ c){
  c.q=droit();
  float e=pas(),r=length(c.q),u=atan(c.q.x,c.q.y),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),axe=atan(vise().x,vise().y);
  float loin=.3+7.*c.n*c.n+3.*gagne,pres=9.,pose=0.;vec3 traits=vec3(0.);relief=-.3;
  // l'arbre : des troncs partent du Pokémon ; chacun se divise, puis se divise encore. Chaque tronc frappe à son heure : large et blanc, puis il s'amincit jusqu'au coup suivant
  for(int i=0;i<4;i++){
    float tronc=float(i);vec2 h=troncs[i];
    float a=tronc<.5 ? axe : tronc<1.5 ? .8 : tronc<2.5 ? -1.4 : 1.7;
    if(cos(u-a)<-.1)continue;
    float horloge=c.t*(4.2+1.6*h.y)+h.x*9.+.45*sin(c.t*3.1+tronc*2.),coup=floor(horloge),depuis=fract(horloge),force=mix(1.45,.6,smoothstep(0.,.75,depuis));
    float g0=mod(coup,43.)*3.+tronc*7.,r1=.7+.7*hasard(vec2(coup,tronc)).x,x=r*sin(u-a),y=r*cos(u-a),z1=max(y-r1,0.);
    vec2 l0=vec2(.36,.36*1.05)*brise(y*1.05,g0)*min(y,1.)+vec2(.1,.36)*brise(y*3.6,g0+1.)*min(y*2.,1.),l1;
    for(int b=0;b<4;b++){
      float j=tronc*4.+float(b),b1=floor(j*.5),s1=mod(b1,2.)*2.-1.,s2=mod(j,2.)*2.-1.,g2=g0+j*13.+300.;
      vec2 h1=hasard(vec2(b1,5.)),h2=hasard(vec2(j,9.));
      // la même ligne pour tous jusqu'à la fourche ; après elle, chacun la sienne
      if(b==0||b==2)l1=l0+vec2(z1,step(r1,y))*s1*(.4+.25*h1.y)+vec2(.24,.24*1.7)*brise(y*1.7,g0+b1*11.+100.)*smoothstep(0.,.5,z1);
      float r2=r1+.9+1.1*h1.x,z2=max(y-r2,0.);
      vec2 l=l1+vec2(z2,step(r2,y))*s2*(.32+.3*h2.y)+vec2(.17,.17*2.6)*brise(y*2.6,g2)*smoothstep(0.,.4,z2);
      float bout=c.n*(.6+.4*c.n)*(tronc<.5 ? 4.6 : 8.6)*(.75+.4*h2.x)*(.9+.2*hasard(vec2(coup,j)).y)+3.*gagne-1.8*perdu,reste=max(1.-y/max(bout,.01),0.);
      float gros=(.12+.04*c.e)*force*min(1.,.4+.4*bout)*(1.-.42*smoothstep(0.,.3,z1)-.28*smoothstep(0.,.3,z2))*(tronc<.5 ? 1.2 : 1.)*pow(reste,.55)*smoothstep(-.12,.2,y)*(1.-.4*perdu);
      // des épines : à presque chaque cassure, un filament part de travers et s'éteint
      float n=floor(y/.8+h2.y),y0=(n-h2.y+.15)*.8,z=(y-y0)/.55,cote=hasard(vec2(n,g2)).x>.5 ? 1. : -1.,travers=l.y+cote*1.1;
      if(z>0.&&z<1.&&y0>.5)eclair(traits,pose,(x-l.x-cote*1.1*(y-y0))/sqrt(1.+travers*travers),gros*.5*(1.-z),e,.8);
      eclair(traits,pose,(x-l.x)/sqrt(1.+l.y*l.y),gros,e,.82+.01*j);pres=min(pres,max(abs(x-l.x)*.8-gros,0.)/(.02+5.*gros));
    }
  }
  etincelles(traits,pose,c.q,.85,c.t*5.,.36*step(r,loin)*step(.9,r)*(1.-perdu),e);
  // l'impact : une grande étoile jaillit du point de contact, son onde brisée court sur le terrain, puis elle se rompt en étincelles
  if(heurt>0.&&heurt<1.){
    vec2 o=vDalle-impact;float ro=length(o),ao=atan(o.x,o.y),ici=1.-heurt,coup=floor(heurt*5.);
    for(int i=0;i<13;i++){
      float j=float(i);vec2 h=hasard(vec2(j*2.3+1.,6.));
      float a=(j+h.x*.75)*.4833,x=ro*sin(ao-a),y=ro*cos(ao-a),debut=3.4*heurt*heurt*(1.+h.y),fin=(1.5+4.2*h.y*h.y)*smoothstep(0.,.13,heurt)+debut*.7;
      if(y<0.||y>fin)continue;
      vec2 l=vec2(.2,.44)*brise(y*2.2,j*3.+mod(coup,31.)*5.)*min(y*.7,1.);
      eclair(traits,pose,(x-l.x)/sqrt(1.+l.y*l.y),.2*ici*clamp((y-debut)/.3,0.,1.)*pow(1.-y/fin,.8),e,1.);
    }
    float onde=ro-5.2*(1.-carre(ici))-.22*brise(ao*3.2,5.).x-.09*brise(ao*11.,9.).x;
    eclair(traits,pose,onde,.07*ici*ici*smoothstep(.25,.6,hasard(vec2(floor(ao*4.),3.)).x+.3*ici),e,.95);
    etincelles(traits,pose,o,.6,9.*heurt,.75*ici*step(ro,1.+6.*heurt),e);
    // son cœur : des pointes inégales, ambre, or puis blanc ; il garde sa forme, sinon le choc scintille
    float tour=(ao+.13*sin(ao*5.))*2.5465+16.,pointe=abs(fract(tour)-.5)*2.,longue=hasard(vec2(mod(floor(tour),16.),3.)).x,coeur=(.75+(.5+1.5*longue)*pointe*pointe*pointe)*smoothstep(0.,.05,heurt)*(1.-smoothstep(.12,.5,heurt)),m=franc(coeur-ro,e);
    vec3 f=mix(ambre,or,franc(coeur*.82-ro,e));f=mix(f,blanc,franc(coeur*.6-ro,e));
    traits=mix(traits,f,m);pose=max(pose,m);pres=min(pres,max(ro-coeur,0.)*2.5);if(m>.004)relief=1.;
  }
  // le terrain s'assombrit sous la décharge ; une lueur d'ambre suit les éclairs, sans aplat
  float halo=exp(-pres*2.2),sombre=smoothstep(0.,1.4,min(loin-r,c.f+.7+.6*gagne));
  vec3 col=mix(nuit,vec3(.62,.27,.02),halo*.6);voile=max(sombre*.6,halo*.62*smoothstep(-.2,.5,loin-r));
  voile=max(voile,pose);
  return mix(col,traits,pose);
}`,br=mr+`
uniform sampler2D tete;uniform float flanc;
const vec3 encre=vec3(.05,.015,.13),indigo=vec3(.16,.07,.45),violet=vec3(.42,.15,.83),mauve=vec3(.72,.34,1.),rose=vec3(1.,.36,.86),pale=vec3(1.,.88,1.);
// une pièce de la tête (bas : la mâchoire) : ses distances au bord du corps, des crocs, des clairs et des ombres
vec4 piece(vec2 p,float bas){return texture2D(tete,vec2((p.x+2.6)/6.1,(clamp((p.y+1.8)/4.5,.004,.996)+bas)*.5));}
vec3 element(Champ c){
  float e=pas(),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),apres=heurt>0. ? heurt : 0.;
  // l'énergie : de longs rubans couchés, qui partent du Pokémon et s'ouvrent vers les côtés
  vec4 remous=bruit(c.q*vec2(.04,.06)+vec2(c.t*.02,-c.t*.06));
  vec2 q=c.q+(remous.rg-.5)*vec2(2.6,2.8)*smoothstep(.4,3.,length(c.q));
  float r=length(q),u=atan(q.x,q.y),v=log(r+.6),loin=.6+7.4*c.n*c.n+3.*gagne;
  float courbe=u+.07*sin(v*3.4-c.t*1.8),ruban=bruit(vec2(courbe*.5,v*.1-c.t*.2)).r-.5,fil=bruit(vec2(courbe*1.35+remous.b*.1,v*.12-c.t*.3)).g-.5,frange=bruit(vec2(u*1.6,v*.42-c.t*.6)).r-.5;
  float f=min(min((loin-r)*.45,.55)+ruban*1.9+frange*.6*smoothstep(3.,0.,loin-r)-perdu*.5,c.f+.5+ruban),large=smoothstep(.3,1.8,r),h=.36+(ruban*1.35+fil*1.1)*large+.1*c.e;
  vec3 col=aplats(h,encre*1.4,indigo*.8,indigo*1.45,violet,mauve,vec4(.08,.27,.5,.8));
  col=mix(col,rose,trait(fil-.09,.011)*large*step(.0,ruban));                          // de fins filets roses courent entre les rubans
  col=mix(encre,col,franc(f-.03,fwidth(f)+1e-4));
  voile=max(franc(f+.03,fwidth(f)+1e-4),franc(min(loin-r-.6,c.f+.3),e*3.))*.94;relief=clamp(.1+.3*f,-.2,.4);
  // la tête : elle se condense du cou vers le museau en s'élançant, gueule ouverte ; la mâchoire se referme sur l'impact, puis tout se défait en lambeaux
  float forme=smoothstep(.18,.92,c.n),mord=apres>0. ? 1. : smoothstep(.72,1.,tension),reste=1.-smoothstep(.16,.8,apres);
  reste*=1.-smoothstep(.1,.55,perdu);
  if(reste>0.&&forme>0.){
    // de profil, cornes vers le haut de l'écran : elle part du Pokémon, prend son élan sur le côté et happe l'adversaire
    float etroit=1.-smoothstep(3.,5.5,flanc),gueule=1.24-.52*etroit,taille=gueule*mix(.35,1.,forme)*(1.+.05*sin(mord*3.14)),bee=mix(.05,.46,smoothstep(.4,.95,c.n))*(1.-mord)+.03,a=mix(.6,1.5-.25*sens,etroit);   // sur un terrain étroit, plus petite et debout
    vec2 axe=vec2(cos(a),sin(a)),o=c.q-mix(vec2(-.3,0.),vise()-axe*(3.3-.55*mord)*gueule,forme*(2.-forme)),p=vec2(dot(o,axe),dot(o,vec2(axe.y,-axe.x))*sens)/taille;
    float lambeau=bruit(p*vec2(.07,.22)+vec2(-c.t*.12,.3)).r;p.x+=(lambeau-.5)*2.4*(1.-reste);p.y+=(lambeau-.5)*.5*(1.-reste)+.02*sin(p.x*3.-c.t*5.)*smoothstep(.2,-2.,p.x);
    float ronge=.42*(1.-reste)*(.4+1.6*lambeau)+max(0.,(p.x+2.3)/5.4-forme*1.45+.35+(lambeau-.5)*.5)*1.6*step(forme,.999)+(1.-smoothstep(0.,.3,forme))*.3;
    // elle se détache sur l'ombre qu'elle porte
    float ep=e/taille,grain=bruit(p*vec2(.1,.5)+vec2(c.t*.25,0.)).g-.5;
    for(int i=0;i<2;i++){
      float bas=1.-float(i);                                                     // la mâchoire d'abord, le crâne par-dessus
      vec4 t=piece(tourne(p,bas>0. ? -bee*1.15 : bee*.85),bas);
      float corps=t.r-ronge,croc=t.g-ronge*.7,dedans=max(corps,croc),m=franc(dedans+.05,ep),nimbe=franc(dedans+.2,ep)*(1.-m);
      col=mix(col,encre*.8,nimbe*.85);couvre(nimbe*.85,.98);
      vec3 peau=mix(violet*1.12,indigo*1.5,franc(t.a+grain*.05,ep));
      peau=mix(peau,mauve,franc(t.b+grain*.08,ep));peau=mix(peau,mix(mauve,pale,.45),franc(t.b-.05+grain*.12,ep));
      peau=mix(peau,mauve,franc(grain-.17,fwidth(grain)+1e-4)*franc(-t.a,ep)*.7);                    // l'énergie qui court dans la peau
      peau=mix(peau,rose,franc(.02-abs(corps-.05),ep)*.75);
      vec3 dent=mix(vec3(.8,.62,1.),pale,franc(t.g-.025,ep));
      vec3 teinte=mix(encre,croc>corps ? dent : peau,franc(dedans,ep));
      col=mix(col,teinte,m);couvre(m,1.);
    }
    // l'œil : une amande de lumière sous l'arcade
    vec2 y=tourne(tourne(p,bee*.85)-vec2(1.13,.77),.12);
    float amande=.14*(1.-carre(y.x/.38))-abs(y.y+.03),vit=step(ronge,.12);
    col=mix(col,encre,franc(amande+.05,ep)*vit);col=mix(col,rose,franc(amande,ep)*vit);col=mix(col,vec3(1.,.97,.9),franc(amande-.045,ep)*vit);
  }
  // la morsure éclate : des éclats d'énergie fusent de l'impact
  if(apres>0.&&apres<1.){
    vec2 o=vDalle-impact;
    for(int i=0;i<18;i++){
      float j=float(i);vec2 g=hasard(vec2(j*2.3+1.,j*1.7+3.));
      float a=(j+g.x*.8)*.3491,fuite=1.-carre(1.-apres);
      vec2 p=tourne(o,a)-vec2(0.,.4+(1.2+3.6*g.y)*fuite);
      float haut=(.75+.9*g.x)*(1.-apres),large=(.11+.08*g.y)*(1.-apres),x=abs(p.x+.12*p.y*p.y*(g.x-.5)*3.),d=large*(p.y>0. ? 1.-p.y/max(haut*.45,.01) : 1.+p.y/max(haut,.01))-x,m=franc(d+.03,e)*step(.012,large);
      col=mix(col,mix(encre,mix(mix(violet,rose,step(.5,g.y)),pale,franc(d-large*.45,e)),franc(d,e)),m);couvre(m,1.);
    }
  }
  return col;
}`,xr=[{corps:[`0,-.02! .5,.16 1.1,.2 1.7,.16 2.25,.2 2.6,.06 2.98,-.26! 3.14,.02 3.16,.32 3.02,.56 2.78,.66! 2.5,.56 2.1,.62 1.72,.8! 1.62,1.12! 1.3,1.08 .98,1.2! .5,1.7 -.3,2.12 -1.3,2.2! -.5,1.78 .02,1.32 .22,1.04! -.4,1.36 -1.2,1.42 -2.1,1.12! -1.2,1.02 -.6,.84 -.28,.56! -.8,.66 -1.35,.6 -1.9,.3! -1.2,.26 -.7,.14 -.4,-.02! -.75,-.08 -1.1,-.22 -1.4,-.5! -.8,-.4 -.3,-.3 0,-.02!`],crocs:[`2.24,.26! 2.46,-.25 2.36,-.78! 2.7,-.36 2.76,.02!`,`1.78,.2! 1.92,-.12 1.82,-.46! 2.1,-.14 2.18,.22!`,`1.36,.2! 1.47,-.08 1.36,-.36! 1.62,-.08 1.72,.2!`,`.98,.22! 1.06,-.02 .95,-.26! 1.2,-.02 1.3,.22!`,`.62,.22! .7,.0 .6,-.17! .82,.02 .92,.22!`],clair:[`3.04,.4! 2.8,.58 2.5,.47 2.05,.53 1.62,.7! 1.9,.44 2.4,.34 3.04,.4!`,`1.54,1.06! 1.28,1.0 .92,1.1! .44,1.6 -.3,1.98 -1.1,2.12! -.2,1.66 .3,1.3 .56,.96! 1.,.92 1.54,1.06!`,`-.1,1.02! -.7,1.24 -1.2,1.28 -1.8,1.14! -1.1,1.06 -.5,.92 -.1,1.02!`,`-.3,.44! -.8,.54 -1.2,.5 -1.6,.34! -1.1,.32 -.7,.24 -.3,.44!`],sombre:[`0,.08! .5,.27 1.1,.31 1.7,.27 2.25,.3 2.7,.12! 2.25,.42 1.7,.4 1.3,.5 .9,.46 .5,.6! .5,.36 .2,.22 0,.08!`,`2.98,.3! 2.84,.38 2.68,.32! 2.8,.22 2.98,.3!`,`1.5,.62! 1.1,.56 .72,.74 .6,1.06! .4,.7 .7,.44 1.2,.46 1.5,.62!`]},{corps:[`0,.02! .5,-.1 1.1,-.12 1.7,-.08 2.25,-.1 2.55,.06 2.8,.3! 2.92,.02 2.82,-.26 2.6,-.42! 2.42,-.56 2.36,-.72 2.36,-1.0! 2.1,-.8 1.96,-.62 1.84,-.52! 1.5,-.5 1.2,-.58 1.02,-.68! .86,-.82 .7,-1.02 .62,-1.3! .4,-1.02 .3,-.82 .2,-.68! -.2,-.76 -.7,-.98 -1.1,-1.3! -.9,-.8 -.5,-.4 0,.02!`],crocs:[`2.12,-.14! 2.26,.3 2.12,.76! 2.46,.36 2.58,-.02!`,`1.6,-.12! 1.72,.16 1.6,.46! 1.88,.16 1.98,-.12!`,`1.18,-.14! 1.28,.1 1.17,.36! 1.42,.1 1.52,-.12!`,`.8,-.14! .88,.06 .78,.26! 1.0,.05 1.1,-.14!`],clair:[`2.76,.12! 2.82,-.1 2.6,-.3 2.3,-.3! 2.0,-.3 1.5,-.24 1.2,-.32! 1.6,-.16 2.1,-.18 2.45,-.06 2.76,.12!`],sombre:[`.1,-.1! .6,-.24 1.2,-.3 1.9,-.42 2.4,-.5! 1.9,-.62 1.4,-.62 1.02,-.68! .7,-.62 .3,-.4 .1,-.1!`]}];function Sr(e){let t=e.split(` `).map(e=>({x:Number(e.split(`,`)[0]),y:parseFloat(e.split(`,`)[1]),vif:e.endsWith(`!`)})),n=[];for(let e=0;e<t.length-1;e++){let r=t[e],i=t[e+1],a=r.vif?r:t[e-1]??r,o=i.vif?i:t[e+2]??i;for(let e=0;e<1;e+=.25){let t=t=>.5*(2*r[t]+(i[t]-a[t])*e+(2*a[t]-5*r[t]+4*i[t]-o[t])*e*e+(3*r[t]-a[t]-3*i[t]+o[t])*e*e*e);n.push([t(`x`),t(`y`)])}}return n}function Cr(){let e=new Uint16Array(264576);xr.forEach((t,n)=>Object.values(t).forEach((t,r)=>{let i=t.map(e=>{let t=Sr(e),n=t.map(e=>e[0]),r=t.map(e=>e[1]);return{cotes:Float64Array.from(t.flatMap(([e,n],r)=>{let[i,a]=t[(r+1)%t.length],o=i-e,s=a-n;return[e,n,o,s,1/(o*o+s*s||1)]})),x0:Math.min(...n),x1:Math.max(...n),y0:Math.min(...r),y1:Math.max(...r)}});for(let t=0;t<156;t++)for(let a=0;a<212;a++){let o=(a+.5)/212*6.1-2.6,s=(t+.5)/156*4.5-1.8,c=-1;for(let{cotes:e,x0:t,x1:n,y0:r,y1:a}of i){let i=Math.max(t-o,o-n,r-s,s-a);if(-i<=c&&i>0)continue;if(i>.35){c=Math.max(c,-i);continue}let l=9,u=!1;for(let t=0;t<e.length;t+=5){let n=o-e[t],r=s-e[t+1],i=e[t+2],a=e[t+3],c=(n*i+r*a)*e[t+4];c=c<0?0:c>1?1:c;let d=n-c*i,f=r-c*a,p=d*d+f*f;p<l&&(l=p),r<0!=r<a&&n<r/a*i&&(u=!u)}c=Math.max(c,(u?1:-1)*Math.sqrt(l))}e[((t+n*156)*212+a)*4+r]=h.toHalfFloat(c)}}));let t=new m(e,212,312,Ae,S);return t.minFilter=t.magFilter=j,t.needsUpdate=!0,t}var wr=mr+`
const vec2 lumiere=vec2(-.56,-.83);                                              // d'où vient le jour, à l'écran : en haut à gauche
float chez,bout;                                                                 // c.f au point peint, et ligne()
float ligne(float gagne){return sens*(front*(bord+1.)+centre-(sens>0. ? cartes.y : cartes.w))+3.*gagne;}   // où passe la rencontre, sans ses vagues ; lue au centre d'une forme, elle ne la coupe pas
// le relief d'une forme dont le centre est en y (vers l'adversaire) : il compense la distance à la rencontre, et la forme passe entière devant celle d'en face, ou derrière
float rang(float devant,float y){return devant+(bout-y-chez)/9.9;}
// de la poussière en bouffées, à deux tons ; dense : de 0 à 1
void poussiere(inout vec3 col,vec2 p,float t,float dense,vec3 sombre,vec3 claire,float devant){
  if(dense<.12)return;
  float g=(dense-.8)*1.1,m=smoothstep(0.,.05,min(bulles(p,t)+g,dense*2.-.3));
  col=mix(col,mix(sombre,claire,smoothstep(0.,.05,bulles(p+vec2(.16,.26),t)+g-.12)),m);couvre(m,devant);
}
// un bloc de pierre à sept pans, de rayon R, tourné de a : une face vers le ciel, des flancs selon le jour, des arêtes vives. p : le point, depuis son centre, à l'écran
void bloc(inout vec3 col,vec2 p,float R,float a,vec2 g,vec3 pierre,float e,float devant){
  if(R<.03||dot(p,p)>1.5*R*R)return;
  p=tourne(p,a)/R;vec2 l=tourne(lumiere,a),n=l;float d=9.,s=9.,ep=e/R,bord=min(.032/R,.12);
  p*=vec2(1.16-.32*g.x,.84+.32*g.x);
  for(int k=0;k<7;k++){
    vec2 h=hasard(vec2(float(k)*3.+floor(g.x*97.),floor(g.y*89.)));
    float t=(float(k)+.7*h.x)*.8976,b=.62+.26*h.y;vec2 v=vec2(cos(t),sin(t));
    float x=b-dot(p,v);if(x<d){d=x;n=v;}
    s=min(s,b*.6-dot(p-l*.16,v));
  }
  if(d<-bord-ep)return;
  float flanc=dot(n,l),ride=dot(p,vec2(cos(g.x*6.3),sin(g.x*6.3)))+.12*(g.y-.5),fente=dot(p,vec2(sin(g.y*6.3),cos(g.y*6.3)))+.1*abs(fract(ride*2.3)-.5);
  vec3 ombre=pierre*vec3(.3,.29,.33),jour=min(pierre*1.42+.05,1.),f=mix(ombre,pierre*.92,smoothstep(-.55,.75,flanc));
  vec3 face=mix(jour,mix(pierre,jour,.45),franc(ride,ep));face=mix(face,min(jour*1.12+.03,1.),franc(dot(p,vec2(cos(g.y*5.+2.),sin(g.y*5.+2.)))-.2,ep));f=mix(f,face,franc(s,ep));
  f=mix(f,ombre*1.25,franc(.016-abs(fente),ep)*franc(s,ep)*step(ride,.18));       // une fissure, sur la face
  f=mix(f,min(jour*1.18+.05,1.),franc(.02-abs(s),ep)*smoothstep(-.1,.4,flanc));   // l'arête prend la lumière
  float m=franc(d+bord,ep);
  col=mix(col,mix(pierre*vec3(.1,.08,.09),f,franc(d,ep)),m);couvre(m,devant);
}
`,Tr=((nt.choc-280+110-nt.eveil)/(nt.choc-nt.eveil)).toFixed(4),Er=`// l'assaut, de 0 à 1 : il part avec la charge du Pokémon, accélère avec elle, et finit juste après le choc ; sans mouvement (réglage réduit), il est déjà mené
float assaut(float n){
  if(heurt>0.)return min(1.,.82+.9*heurt);
  if(n>.999&&tension<.001)return 1.;
  float t=.5-sin(asin(1.-2.*clamp(tension,0.,1.))/3.);                           // ease(), à l'envers : le temps, de l'éveil au choc
  return .82*pow(max(0.,(t-${Tr})/(1.-${Tr})),1.5);
}
`,Dr=wr+`
struct Morceau{float d;float force;vec2 face;vec2 centre;float tirage;};          // distance à la fêlure la plus proche, sa force, vers où elle est ; centre et tirage du morceau
`+Er+`// f, de force a, par-dessus ce qui est peint : la glace laisse voir ce qu'elle couvre
void pose(inout vec3 col,vec3 f,float a,float devant){
  if(a<.004)return;
  float reste=voile*(1.-a);col=(f*a+col*reste)/(a+reste);voile=a+reste;relief=max(relief,devant);
}
vec2 germe(vec2 i,vec2 maille){return (i+.5+(hasard(i+3.)-.5)*.92)*maille;}
Morceau craquelure(vec2 p,vec2 maille){
  vec2 g=floor(p/maille),i0=g,c0=p;float d=99.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=g+vec2(x,y),o=germe(i,maille);float l=dot(o-p,o-p);if(l<d){d=l;c0=o;i0=i;}}
  Morceau k=Morceau(9.,0.,vec2(0.),c0,hasard(i0+77.).x);
  for(int n=0;n<9;n++){
    if(n==4)continue;
    vec2 i=i0+vec2(n%3-1,n/3-1),o=germe(i,maille),v=normalize(o-c0);float l=dot((c0+o)*.5-p,v);
    if(l<k.d){k.d=l;k.face=v;k.force=hasard(i+i0+51.).x;}
  }
  return k;
}
// des fêlures en rayons autour de q = 0, droites (zigzag : 0) ou brisées (1) : la distance à la plus proche
float rayons(vec2 q,float n,float graine,float zigzag){
  float r=length(q),brise=(abs(fract(r*.37+graine)-.5)*1.5+abs(fract(r*1.1+graine*3.)-.5)*.6)/(1.+r)*zigzag,t=atan(q.x,q.y)*n/6.2832+brise+graine;
  return abs(fract(t+.3*hasard(vec2(floor(t),graine)).x)-.5)*r*6.2832/n;
}
// les pics, dans l'ordre où ils percent : une file droit sur l'adversaire, deux ailes jusqu'aux bords du terrain, puis, chez le vaincu, ceux du vainqueur. Tous visent l'adversaire.
// pied : depuis le Pokémon ; H : hauteur ; angle : 0 droit devant ; sorti : de 0 à 1
const int PICS=15;
void percee(int i,float part,float gagne,float ici,out vec2 pied,out float H,out float angle,out float sorti,out vec2 h){
  float j=float(i),cote=mod(j,2.)*2.-1.;vec2 v=vise(),cap;h=hasard(vec2(j*1.7+2.,sens*3.+9.));
  if(i<3){pied=v*(.2+.24*j)+vec2(v.y,-v.x)/length(v)*cote*(.62+.1*j);H=1.05+.3*j;cap=normalize(v-pied);sorti=smoothstep(.1*j,.1*j+.3,part);}
  else if(i<11){
    float k=floor((j-3.)*.5);pied=vec2(cote*(1.55+1.45*k+.5*(h.x-.5))+.4*v.x,.1+.2*k+.55*h.y);H=(k<.5 ? 1.95 : k<1.5 ? 2.65 : k<2.5 ? 2.25 : 1.8)*(.86+.28*h.x);
    cap=normalize(v-pied)*.62+vec2(0.,.7);sorti=smoothstep(.16+.13*k,.5+.13*k,part)*smoothstep(-.3,.4,ici-pied.y+.6);
  }else{
    float k=floor((j-11.)*.5);pied=v+vec2(cote*(1.75+2.4*k+.6*(h.x-.5)),-.5+.6*h.y);H=(2.15-.2*k)*(.85+.35*h.x);
    cap=vec2(cote*(.5-.1*k),1.);sorti=smoothstep(.12+.14*k,.6+.14*k,gagne);
  }
  angle=atan(cap.x,cap.y)+(h.y-.5)*.22;
}
`,Or=e=>e-Math.floor(e),kr=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Ar=(e,t)=>{let n=Or(e*.1031),r=Or(t*.1137),i=n*(r+19.19)+r*(n+19.19);return[Or((n+r+2*i)*43.7),Or((n+i)*(r+i)*91.3)]};function jr(e,t){let n=+Tr,r=.5-Math.sin(Math.asin(1-2*Math.min(1,Math.max(0,t.tension)))/3);return t.heurt>0?Math.min(1,.82+.9*t.heurt):t.course[e]>.999&&t.tension<.001?1:.82*Math.max(0,(r-n)/(1-n))**1.5}function Mr(e,t,n,r){let i=e?-1:1,[a,o]=n,s=[o.x-a.x,o.z-a.z],c=Math.hypot(s[0],s[1]),l=Math.max(0,i*t.victoire),u=jr(e,t),d=i*(t.front*(r+1)+(a.z+o.z)/2-n[e].z)+3*l;return Array.from({length:15},(t,r)=>{let a=r%2*2-1,o=Ar(r*1.7+2,i*3+9),f,p,m;if(r<3)f=s[0]*(.2+.24*r)+s[1]/c*a*(.62+.1*r),p=1.05+.3*r,m=kr(.1*r,.1*r+.3,u);else if(r<11){let e=r-3>>1;f=a*(1.55+1.45*e+.5*(o[0]-.5))+.4*s[0],p=[1.95,2.65,2.25,1.8][e]*(.86+.28*o[0]),m=kr(.16+.13*e,.5+.13*e,u)*kr(-.3,.4,d-(.1+.2*e+.55*o[1])+.6)}else{let e=r-11>>1;f=s[0]+a*(1.75+2.4*e+.6*(o[0]-.5)),p=(2.15-.2*e)*(.85+.35*o[0]),m=kr(.12+.14*e,.6+.14*e,l)}return{sorti:m,haut:p,cote:n[e].x+i*f}})}var Nr=Dr+`
const vec3 encre=vec3(.035,.14,.2),creuse=vec3(.3,.53,.62),eau=vec3(.55,.85,.94),givre=vec3(.84,.96,.985),blanc=vec3(1.),irise=vec3(.86,.85,1.);
// un pic de glace, transparent : des flancs droits, une épaule, une pointe taillée ; un pan clair, un pan creux, un biseau blanc. p : depuis son pied, y vers la pointe.
// jour : de quel côté est la lumière ; casse : de 0 à 1, il se fend, puis ses morceaux s'écartent et s'amenuisent
void pic(inout vec3 col,vec2 p,float H,float R,vec2 g,float jour,float casse,float e,float devant){
  if(H<.08||p.y<-.05||p.y>H*1.1||abs(p.x)>R*1.3+.35*casse*H)return;
  p/=H;e/=H;R/=H;
  float fentes=9.;
  if(casse>0.){
    vec3 c=p.y-vec3(.27,.53,.77)+vec3(-.9,.8,-.6)*p.x,k=step(0.,c);float n=k.x+k.y+k.z;
    fentes=min(abs(c.x),min(abs(c.y),abs(c.z)))*.75-casse*.13;p-=casse*vec2(.3*sin(n*2.4+g.x*6.),.09*(n-1.));
  }
  float y=clamp(p.y,0.,1.),x=p.x-(g.x-.5)*.6*R*y,epaule=.3+.22*g.y,w=R*min(min(1.-.45*y,(1.-y)*(1.-.45*epaule)/(1.-epaule)*(.8+.2*(1.-y))),.3+y*7.),bord=min(.02/H,.02);
  float d=min(min((w-abs(x))*.96,p.y),fentes),m=franc(min(d+bord,1.002-p.y),e);if(m<.004)return;
  float u=x/max(w,.004)*jour,eu=e/max(w,.004),arete=(g.y-.5)*.5-.1,taille=franc(y-epaule+.16-.2*abs(u-arete),e),clair=franc(u-arete,eu),biseau=franc(u-arete-.62,eu);
  // chaque pan a sa transparence ; la pointe, taillée, renvoie l'autre lumière
  vec3 f=mix(mix(creuse,eau,.35*y),mix(eau,givre,.35+.5*y),clair);f=mix(f,mix(mix(eau,irise,.5),blanc,clair),taille*.8);f=mix(f,blanc,biseau*.9);
  float a=mix(mix(.42,.6,clair),.72,taille);a=mix(a,.9,biseau);
  float plan=abs(fract(y*1.7+u*.32*(clair*2.-1.)+g.x)-.5);                        // des plans de fracture, dans la masse
  float vif=max(franc(.012-plan,e*1.7)*.55,max(franc(.05-abs(u-arete),eu),franc(.012-abs(y-epaule+.16-.2*abs(u-arete)),e)*.8));vif=max(vif,franc(bord*1.3-abs(d-bord),e));
  f=mix(f,blanc,vif);a=max(a,vif*.95);
  f=mix(f,blanc,smoothstep(.3,0.,y)*.7);                                          // le givre du pied
  float corps=franc(d,e);pose(col,mix(encre,f,corps),m*mix(.8,a,corps),devant);
}
// un éclat, en losange, à deux pans
void eclat(inout vec3 col,vec2 p,float L,float R,float jour,float e,float devant){
  if(L<.04||dot(p,p)>L*L*1.2)return;
  float d=(1.-abs(p.y)/L)*R-abs(p.x),m=franc(d+.014,e);pose(col,mix(encre,mix(mix(creuse,eau,.6),blanc,franc(p.x*jour+R*.15,e)),franc(d,e)),m*.92,devant);
}
vec3 element(Champ c){
  c.q=droit();
  vec2 moi=sens>0. ? cartes.xy : cartes.zw,l=lumiere*sens;
  float e=pas(),r=length(c.q),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),part=assaut(c.n),ici=ligne(gagne),loin=.3+9.5*smoothstep(0.,.72,c.n)+3.*gagne,coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.;
  chez=c.f;bout=ici;relief=-.3;voile=0.;
  vec3 col=eau;
  // la couche : une glace pure, qu'on ne voit qu'à ses reflets et à sa tranche. Fêlée, chaque morceau penche un peu et renvoie la lumière à sa façon
  Morceau k=craquelure(vDalle,vec2(1.75,1.15));
  float passe=part*8.2+4.*gagne,fendu=smoothstep(0.,.5,passe-length((k.centre-moi)*sens)),ouvre=smoothstep(0.,.35,passe-r-k.force*.5);
  float marge=min(min(loin-r-.5*abs(fract(atan(c.q.x,c.q.y)*3.5)-.5),c.f+.75+1.5*gagne),ici-c.q.y+.3+2.*gagne-.75*abs(fract(vDalle.x*.31+.1)-.5)-.4*abs(fract(vDalle.x*.83)-.5))-3.*smoothstep(.45,1.,perdu),couche=franc(marge,e);
  if(couche>.004){
    float large=(.008+.022*k.force)*ouvre+.03*coup*smoothstep(3.5,0.,length(vDalle-impact))+.34*perdu,lisse=k.d-large,vide=franc(-.045-lisse,e);
    float s=dot(vDalle,vec2(.5,.87))*.3+fendu*(k.tirage-.5)*.85+c.t*.03,b=abs(fract(s)-.5),reflet=franc(.1+.05*k.tirage*fendu-b,e*.3)+.6*franc(.014-abs(b-.19),e*.3);
    float a=.13+.17*fendu*k.tirage*k.tirage+.2*reflet+.3*fendu*smoothstep(.2,0.,lisse)*max(dot(k.face,lumiere),0.);
    pose(col,mix(eau,mix(givre,blanc,.5),min(1.,.1+reflet+.5*k.tirage*fendu)),a*couche*(1.-vide),-.3);
    float fil=max(franc(large*(1.-perdu)-k.d,e),franc(.012-abs(lisse),e)*step(.05,perdu))*ouvre,maitre=rayons(c.q-.35*vise(),11.,.37+sens*.11,1.),gros=(.04-.004*r)*smoothstep(0.,.6,passe-r)*(1.-perdu);
    fil=max(fil*(.22+.6*k.force*k.force),franc(gros-maitre,e)*step(.004,gros));
    pose(col,blanc,fil*couche*.95,.05);
    pose(col,blanc,franc(.028-abs(marge-.04),e)*.85,.05);pose(col,eau,franc(.02-abs(marge-.13),e)*.35,.05);   // sa tranche
  }
  // les pics la percent
  for(int i=PICS-1;i>=0;i--){
    vec2 pied,h;float H,a,sorti;percee(i,part,gagne,ici,pied,H,a,sorti,h);
    if(sorti<.01)continue;
    vec2 p=tourne(c.q-pied,-a);if(dot(p-vec2(0.,H*.5),p-vec2(0.,H*.5))>H*H*.62)continue;
    vec2 milieu=pied+vec2(sin(a),cos(a))*H*.5;
    float casse=clamp(perdu*1.25+coup*smoothstep(1.9,.7,length(milieu-(impact-moi)*sens))*1.1,0.,1.),R=H*(.125+.045*h.y),jour=dot(vec2(cos(a),-sin(a)),l)>0. ? 1. : -1.,devant=rang(.84,pied.y+.4*H*cos(a));
    pose(col,blanc,franc(.026*sorti*(1.-length(p)/(H*.62))-rayons(p,10.,h.x,.3),e)*step(length(p),H*.62)*(1.-casse)*.75,.06);   // la couche se fêle en étoile autour de son pied
    // deux plus petits, soudés à son pied
    for(int n=0;n<2;n++){float cote=float(n)*2.-1.,t=n==0 ? h.x : h.y,petit=H*(.4+.28*t)*sorti*smoothstep(.1,.9,sorti);pic(col,tourne(p-vec2(cote*R*.35,.03*H),-cote*(.3+.34*t)),petit,petit*.2,vec2(t,1.-t),jour,casse,e,devant);}
    pic(col,p,H*sorti*(1.+.16*sin(sorti*3.14)),R*(.5+.5*sorti),h,jour,casse,e,devant);
    // un scintillement, de temps en temps, sur son épaule
    vec2 z=abs(vDalle-moi-(pied+vec2(sin(a),cos(a))*H*(.5+.35*h.x))*sens);float brille=.34*pow(max(0.,sin(c.t*2.2+h.x*17.)),6.)*step(.98,sorti)*(1.-casse);
    if(z.x+z.y<brille)pose(col,blanc,franc(sqrt(brille)-sqrt(z.x)-sqrt(z.y),e*2.),devant);
  }
  // l'impact : une étoile de givre, et des éclats qui volent
  if(coup>0.){
    vec2 o=vDalle-impact;float ro=length(o),fuite=1.-carre(coup),tour=atan(o.x,o.y)*2.546+16.,pointe=abs(fract(tour)-.5)*2.,longue=hasard(vec2(mod(floor(tour),16.),7.)).x;
    float etoile=(.5+(.4+2.1*longue)*pointe*pointe*pointe)*smoothstep(0.,.05,heurt)*(1.-smoothstep(.1,.55,heurt));
    pose(col,mix(eau,blanc,franc(etoile*.8-ro,e)),franc(etoile-ro,e)*.92,1.);
    for(int i=0;i<18;i++){
      float j=float(i);vec2 h=hasard(vec2(j*2.3+1.,j*1.3+8.));float a=(j+h.x*.8)*.3491,L=(.16+.42*h.y*h.y)*(1.-carre(heurt))*smoothstep(0.,.06,heurt);
      vec2 p=tourne(o,a);p.y-=.5+(1.1+4.2*h.x)*fuite;eclat(col,tourne(p,(h.y-.5)*2.*heurt),L,L*.3,dot(vec2(cos(a),-sin(a)),lumiere)>0. ? 1. : -1.,e,1.);
    }
  }
  return col;
}`,Pr=wr+`
uniform float flanc;
const vec3 encre=vec3(.07,.05,.045),fond=vec3(.13,.095,.075),boue=vec3(.25,.18,.13),terre=vec3(.42,.32,.23),sable=vec3(.72,.59,.43),creme=vec3(1.,.88,.66);
vec3 pierre(float h){return mix(vec3(.5,.485,.48),vec3(.56,.42,.3),smoothstep(.25,.75,h));}   // de la grise à la brune
// l'ombre d'un bloc sur le terrain : plus il est haut, plus elle s'éloigne de lui
void ombrage(inout vec3 col,vec2 p,float R,float haut){
  vec2 q=p-vec2(.2,.3)*(.4+haut)*R;float m=.55*smoothstep(R*1.02,R*.62,length(q*vec2(1.,1.12)));
  col=mix(col,encre*.6,m);voile=max(voile,m);
}
vec3 element(Champ c){
  c.q=droit();
  float e=pas(),r=length(c.q),u=atan(c.q.x,c.q.y),v=log(r+.6),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),axe=atan(vise().x,vise().y),loin=.3+7.2*c.n*c.n+3.*gagne,ici=ligne(gagne);
  chez=c.f;bout=ici;
  relief=-.3;voile=0.;
  // le lit de l'avalanche : des coulées de gravats et de poussière, étirées dans le sens de la pente
  vec4 n0=bruit(vec2(u*.55,v*.16-c.t*.16)),n1=bruit(vec2(u*1.7+.3,v*.3-c.t*.34));
  float coulee=.34+((n0.r-.5)*1.5+(n1.g-.5)*1.1)*smoothstep(.3,1.9,r),masse=min(loin-r,c.f+.35+.5*gagne)+(n1.r-.5)*1.3;
  vec3 col=aplats(coulee,fond,boue,terre*.85,terre*1.15,sable,vec4(.16,.4,.68,.92));
  col=mix(col,creme,trait(n1.b-.5-.16*(n0.g-.5),.008)*smoothstep(.8,2.4,r)*.55);
  voile=smoothstep(0.,.35,masse)*.95;
  // au front, la poussière bout
  poussiere(col,vDalle*1.15+vec2(0.,-sens*c.t*.8),c.t,1.05*exp(-carre((min(loin-r,c.f+.5)-.25)/.75))*smoothstep(.1,.5,c.n)*(1.-perdu),terre*1.1,sable*1.08,.2);
  // les blocs : des petits, rapides, aux gros, plus lents ; ils roulent, rebondissent et s'ouvrent vers les deux côtés
  for(int k=0;k<5;k++){
    float j=float(k),pose=k<2 ? 1.05 : k<4 ? 1.7 : 2.3,cote=k==4 ? 0. : mod(j,2.)*2.-1.;
    vec2 cours=vec2(cote*(k<2 ? 1.9 : 1.35),k<2 ? 2.1 : k<4 ? 1.55 : 1.7),glisse=cours*c.t*(sens>0. ? 1. : 1.04)-j*vec2(3.7,1.3),b=floor((c.q-glisse)/pose-.5);
    for(int n=0;n<4;n++){
      vec2 i=b+vec2(mod(float(n),2.),floor(float(n)*.5)),h=hasard(i+j*13.+2.),h2=hasard(i+j*5.+61.),o=(i+.5+(h-.5)*.4)*pose+glisse;
      if(h2.x>.86)continue;
      float nait=smoothstep(-.1,.7,min(loin-length(o),ici-o.y+1.1))*smoothstep(.1,1.3,length(o))*(k==4 ? 1. : smoothstep(-.5,.4,o.x*cote+.45)),haut=abs(sin(c.t*(2.6-.3*j)+h.x*6.3));
      float R=pose*(.2+.24*h.y*h.y+.06*h2.y)*nait*(1.+.16*haut)*(1.-.75*perdu*step(.35,h2.y));vec2 p=(c.q-o)*sens;
      ombrage(col,p,R,haut);
      bloc(col,p+vec2(0.,.12)*haut*R,R,h.x*6.3+(cote==0. ? h.y-.5 : cote*sens)*c.t*(1.2+h2.y),h,pierre(h2.x*1.16),e,rang(.5+.05*j,o.y));
    }
  }
  // les grands blocs, arrachés au terrain puis projetés : ils montent, grossissent, et retombent ensemble au moment du choc. Celui du milieu frappe le point d'impact
  float vol=heurt>0. ? 1. : smoothstep(.06,1.,tension),apres=heurt>0. ? heurt : 0.;
  for(int i=6;i>=0;i--){
    float j=float(i),cote=mod(j,2.)*2.-1.;vec2 h=hasard(vec2(j*2.7+1.,14.));
    float a=i==0 ? axe : axe*.4+cote*(.5+.19*j),va=i==0 ? length(impact-(sens>0. ? cartes.xy : cartes.zw))-.35 : 2.6+.55*j,part=clamp(vol*1.12-.02*j,0.,1.),chemin=.55+(va-.55)*part*part*(1.6-.6*part);
    float haut=sin(3.14*min(part,1.)*.92)*(1.-apres)+.12,R=(i==0 ? 1.12*min(1.,.6+.07*flanc) : .5+.3*h.x)*smoothstep(.05,.45,c.n)*(.55+.45*part)*(1.+.3*haut)*(1.-smoothstep(.3,1.,perdu));
    if(i==0&&apres>0.)continue;
    if(i>0)R*=smoothstep(-.6,.4,ici-chemin*cos(a)+1.6);
    vec2 o=vec2(sin(a),cos(a))*(chemin+(i==0 ? 0. : .7*apres+.8*gagne)),p=(c.q-o)*sens;
    // derrière lui, l'air chargé de poussière s'étire
    vec2 q=tourne(c.q-o,-a);float queue=-q.y/(R*(1.2+2.2*part)+.01),file=bruit(vec2(q.x*.5+h.x,q.y*.07+c.t*.5)).r-.5,large=R*.86*(1.-queue)-abs(q.x)+file*R*1.5,m=step(0.,queue)*step(queue,1.)*franc(large,e*2.)*smoothstep(.05,.4,part)*(1.-apres);
    col=mix(col,mix(terre*1.2,mix(sable,creme,.35),franc(large-R*.38,e*2.)),m*.9);couvre(m*.9,rang(.8,o.y));
    ombrage(col,p,R,haut*1.3);
    bloc(col,p+vec2(0.,.2)*haut*R,R,h.y*6.3+cote*(2.6-.2*j)*(part+.35*apres),h,pierre(h.x),e,rang(.9,o.y));
  }
  // l'impact : le grand bloc se fend ; ses morceaux volent, la poussière s'ouvre en couronne, les gravats retombent
  if(heurt>0.&&heurt<1.){
    vec2 o=vDalle-impact;float ro=length(o),ao=atan(o.x,o.y),fuite=1.-carre(1.-heurt),reste=1.-heurt;
    float couronne=exp(-carre((ro-.3-3.4*fuite)/(.5+.6*fuite)))*min(1.,reste*1.7);
    poussiere(col,o*1.25-normalize(o+.001)*fuite*1.4,c.t,1.15*couronne,terre*.95,terre*1.45,.93);poussiere(col,o*1.9-normalize(o+.001)*fuite*2.6+7.,c.t,.92*couronne,sable*.95,creme*.95,.95);
    float tour=(ao+.12*sin(ao*3.+1.))*2.228+14.,pointe=abs(fract(tour)-.5)*2.,longue=hasard(vec2(mod(floor(tour),14.),5.)).x,etoile=(.7+(.9+2.9*longue)*pointe*pointe)*smoothstep(0.,.05,heurt)*(1.-smoothstep(.1,.5,heurt)),m=franc(etoile-ro,e);
    col=mix(col,mix(sable*1.15,mix(creme,vec3(1.),.5),franc(etoile*.72-ro,e)),m);couvre(m,1.);
    for(int i=0;i<21;i++){
      float j=float(i);vec2 h=hasard(vec2(j*3.1+2.,j*1.7+4.));bool gros=i<6;
      float a=(j+h.x*.8)*(gros ? 1.0472 : .4189)+sens*.4,d=gros ? .5+(1.+1.5*h.y)*fuite : .3+(1.6+3.9*h.y)*fuite,saut=sin(3.14*min(heurt*1.25,1.));
      float R=(gros ? .5+.16*h.x : .1+.17*h.x*h.x)*(1.-smoothstep(.55,1.,heurt))*(1.+.35*saut);vec2 p=o-vec2(sin(a),cos(a))*d;
      ombrage(col,p,R,saut*.7);
      bloc(col,p+vec2(0.,.35)*saut*R,R,h.y*6.3+(h.x-.5)*9.*fuite,h,pierre(fract(h.y*3.)),e,1.);
    }
  }
  return col;
}`,Fr=Dr+`
const vec3 encre=vec3(.085,.052,.032),brun=vec3(.2,.137,.097),terre=vec3(.34,.25,.178),ocre=vec3(.53,.405,.28),sable=vec3(.8,.685,.52),creme=vec3(.97,.89,.74),braise=vec3(.92,.5,.14);
// un pic de terre : une dalle arrachée au sol, aux bords entaillés, un pan au jour et un à l'ombre, chacun taillé en facettes. p : depuis son pied, y vers la pointe ; jour : de quel côté est la lumière
void pic(inout vec3 col,vec2 p,float H,float R,vec2 g,float jour,float e,float devant){
  if(H<.08||R<.03)return;
  float y=p.y/H,x=-p.x*jour/R;if(abs(x)>1.4||y<-.15||y>1.02)return;
  float cote=x<0. ? -1. : 1.,sommet=(g.x-.5)*.5,haut=clamp(1.-y,0.,1.),t=y*(1.9+1.3*g.x)-abs(x)*.22+cote*.21+g.y*7.,q=fract(t);vec2 r=hasard(vec2(floor(t),cote+floor(g.x*91.)));
  float large=min(1.,haut*(1.55+.5*(cote>0. ? g.x : g.y))),w=large*(.8+.2*haut)-(.05+.17*r.x)*smoothstep(0.,.75,q)*step(.12,haut)*min(1.,haut*2.5);   // chaque cran rentre peu à peu, puis ressort net
  float axe=sommet*y,d=min((w-abs(x-axe))*R*.82,(y+.03+.09*abs(fract(x*1.4+g.x)-.5))*H),m=franc(min(d+.024,(1.004-y)*H),e);
  if(m<.004)return;
  float arete=axe+((g.y-.5)*.5+.26*(abs(fract(y*1.35+g.x*5.)-.5)*4.-1.))*min(1.,haut*1.3),ex=e/R,ey=e/H,ombre=franc(x-arete,ex);
  float coupe=y*2.6+(x-arete)*(ombre>.5 ? -.75 : .6)+g.y*5.;vec2 pan=hasard(vec2(floor(coupe),ombre>.5 ? 3. : 11.)+floor(g*37.));   // les facettes de chaque pan
  vec3 jourF=mix(ocre,mix(ocre,sable,.75),step(.45,pan.x)),nuit=mix(brun*.9,terre,step(.5,pan.x));
  jourF=mix(jourF,sable,franc(axe-w+.2+.2*pan.y-x,ex));nuit=mix(nuit,mix(terre,ocre,.5),franc(x-axe-w+.16,ex)*step(.4,pan.y));   // le bord prend la lumière ; le reflet du sol, de l'autre côté
  vec3 f=mix(jourF,nuit,ombre);
  float joint=abs(fract(coupe+.5)-.5)/2.6;f=mix(f,mix(f,encre,.55),franc(.004+.006*pan.y-joint,ey)*step(.3,pan.y));
  f=mix(f,creme,franc(.05-abs(x-arete+.03),ex)*(1.-ombre)*step(y,.93)*.85);
  f=mix(f,brun,smoothstep(.22,0.,y)*.6);                                          // son pied, dans l'ombre du trou
  col=mix(col,mix(encre,f,franc(d,e)),m);couvre(m,devant);
}
vec3 element(Champ c){
  c.q=droit();
  vec2 moi=sens>0. ? cartes.xy : cartes.zw,l=lumiere*sens;
  float e=pas(),r=length(c.q),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),part=assaut(c.n),ici=ligne(gagne),loin=.3+9.5*smoothstep(0.,.72,c.n)+3.*gagne,coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.,reste=1.-smoothstep(.1,.85,perdu);
  chez=c.f;bout=ici;relief=-.3;voile=0.;
  // la couche : une terre sèche et lisse, à deux tons. Rompue, chaque plaque se soulève ; son bord prend le jour, ou montre sa tranche
  vec4 n=bruit(vDalle*.33),fin=bruit(vDalle*1.1);
  Morceau k=craquelure(vDalle+(n.rg-.5)*.42+(fin.rg-.5)*.14,vec2(1.75,1.15));
  float passe=part*8.2+4.*gagne,fendu=smoothstep(0.,.5,passe-length((k.centre-moi)*sens)),ouvre=smoothstep(0.,.35,passe-r-k.force*.5),onde=exp(-carre((passe-r-.7)/.8))*smoothstep(0.,.2,part)*(1.-gagne);
  float marge=min(loin-r+(n.r-.5)*1.4,c.f+.3+1.5*gagne+(n.g-.5)*.5)-3.*smoothstep(.45,1.,perdu),couche=franc(marge,e);
  vec3 col=encre;
  if(couche>.004){
    float strate=bruit(vDalle*vec2(.07,.24)+3.).r+(n.b-.5)*.16;
    col=mix(mix(terre,ocre,.3),mix(terre,ocre,.62),franc(strate-.44,.006));col=mix(col,mix(ocre,sable,.18),franc(strate-.66,.006));col=mix(col,terre*.92,trait(n.b-.5,.006)*.5);
    col*=1.+fendu*((k.tirage-.5)*.42+.12*onde);
    float leve=fendu*(.35+.65*k.tirage)+.6*onde,large=(.012+.05*k.force)*ouvre+.05*coup*smoothstep(3.5,0.,length(vDalle-impact))+.34*perdu,lisse=k.d-large,pente=dot(k.face,lumiere);
    col=mix(col,mix(col*.42,mix(sable,creme,.3),step(0.,pente)),franc(.02+.085*leve*abs(pente)-lisse,e)*step(.01,ouvre));
    // la rupture : noire ; elle ne rougeoie qu'un instant, au passage de l'onde
    float maitre=rayons(c.q-.35*vise(),9.,.37+sens*.11,1.)+(fin.g-.5)*.12,gros=(.085-.008*r)*smoothstep(0.,.6,passe-r),noir=max(franc(-lisse,e)*step(.004,large),franc(gros-maitre,e)*step(.006,gros));
    col=mix(col,sable,franc(.03-abs(maitre-gros-.02),e)*step(.02,gros)*.7);
    col=mix(col,mix(encre*.8,braise*.8,onde*.6),noir);
    col=mix(col,mix(sable,encre,franc(.045-marge,e)),franc(.1-marge,e));            // sa tranche
    voile=couche*.97;if(noir>.5&&perdu>.02)voile*=1.-smoothstep(.02,.3,perdu)*noir;
  }
  // la poussière que l'onde chasse devant elle
  poussiere(col,vDalle*1.3-vec2(0.,c.t*.4),c.t,1.02*exp(-carre((passe-r-.15)/.5))*smoothstep(.05,.3,part)*(1.-smoothstep(.7,1.,part))*step(-.4,ici-c.q.y),ocre,sable,.4);
  // les pics la percent
  for(int i=PICS-1;i>=0;i--){
    vec2 pied,h;float H,a,sorti;percee(i,part,gagne,ici,pied,H,a,sorti,h);
    sorti*=reste;if(sorti<.01)continue;
    vec2 p=tourne(c.q-pied,-a);if(dot(p-vec2(0.,H*.5),p-vec2(0.,H*.5))>H*H*.62)continue;
    float R=H*(.2+.05*h.y),jour=dot(vec2(cos(a),-sin(a)),l)>0. ? 1. : -1.,devant=rang(.84,pied.y+.4*H*cos(a)),monte=H*sorti*(1.+.18*sin(sorti*3.14));
    vec2 s=p-tourne(vec2(.14,.2)*sens,-a);float ombre=.55*min(1.,sorti*2.)*smoothstep(R*1.15,R*.55,length(vec2(s.x,s.y-clamp(s.y,0.,monte*.75))));
    col=mix(col,encre*.6,ombre);couvre(ombre,devant-.03);
    float trou=max(franc(R*1.05*sorti-length(p*vec2(1.,1.9)),e),franc(.1*sorti*(1.-length(p)/(H*.75))-rayons(p,6.,h.x,1.),e)*step(length(p),H*.75));col=mix(col,encre*.8,trou);couvre(trou,.06);   // la terre se rompt en étoile autour de son pied
    float cote=h.x>.5 ? 1. : -1.,petit=monte*(.42+.2*h.y);pic(col,tourne(p-vec2(cote*R*.8,-.03*H),-cote*(.36+.25*h.y)),petit,petit*.27,h.yx,jour,e,devant);   // un petit l'accompagne, à son pied
    pic(col,p,monte,R*(.5+.5*sorti),h,jour,e,devant);
    for(int n=0;n<3;n++){float t=float(n)-1.;vec2 g=fract(h*(3.+t)+.21*t);bloc(col,(p-vec2(t*R*1.05,-.06*H+.05*H*t*t))*sens,(.07+.13*g.x)*H*.5*sorti,g.y*6.3,g,mix(terre*1.2,ocre,g.y),e,devant);}   // des blocs arrachés, à son pied
  }
  // l'impact : l'onde de choc court sur le terrain en couronne de sable déchirée ; la terre jaillit
  if(coup>0.){
    vec2 o=vDalle-impact;float ro=length(o),ao=atan(o.x,o.y),rond=6.2*(1.-carre(coup));
    float tour=ao*2.546+16.,s=tour+.22*sin(ao*3.),dent=abs(fract(s)-.5)*2.,pointe=(.35+.65*hasard(vec2(mod(floor(s),16.),11.)).x)*dent*dent;
    float anneau=ro-rond*.82,vie=coup*smoothstep(.22,.62,coup),bande=min(anneau+(.36+.25*pointe)*vie,(.14+1.25*pointe)*vie-anneau)-.3*vie*smoothstep(.05,-.25,bruit(vec2(ao*.35,heurt*.3)).g-.42),m=franc(bande,e*1.5)*smoothstep(0.,.08,heurt);
    col=mix(col,mix(ocre,sable,franc(bande-.13*vie,e*1.5)),m);couvre(m,.97);
    float etoile=(.4+(.5+1.6*hasard(vec2(mod(floor(tour),16.),3.)).x)*pointe*1.3)*smoothstep(0.,.05,heurt)*(1.-smoothstep(.1,.5,heurt)),w=franc(etoile-ro,e);
    col=mix(col,mix(sable,creme,franc(etoile*.68-ro,e)),w);couvre(w,1.);
    for(int i=0;i<14;i++){
      float j=float(i);vec2 h=hasard(vec2(j*2.9+3.,j*1.3+7.));
      float a=(j+h.x*.8)*.4488,saut=sin(3.14*min(heurt*1.2,1.)),R=(.1+.24*h.y*h.y)*(1.-smoothstep(.6,1.,heurt))*(1.+.45*saut);
      vec2 p=o-vec2(sin(a),cos(a))*(.4+(1.3+3.8*h.x)*(1.-carre(coup)));
      bloc(col,p+vec2(0.,.7)*saut*(.4+h.y),R,h.y*6.3+(h.x-.5)*11.*heurt,h,mix(terre*1.2,ocre,h.x),e,1.);
    }
  }
  return col;
}`,Ir=Dr+`
// un croissant de rayon R, centré sur l'angle a, effilé aux deux bouts : la distance à son bord, positive dedans
float croissant(vec2 q,float R,float a,float long_,float g){
  float t=atan(q.x,q.y)-a;t=abs(mod(t+3.1416,6.2832)-3.1416);
  return g*(1.-carre(min(t/long_,1.)))-abs(length(q)-R-g*.5*(1.-t/long_))-step(long_,t);
}
// des éclats en losange lancés de o = 0 : i, le numéro ; fuite : de 0 à 1
float lance(vec2 o,int i,float fuite,float portee,out vec2 h){
  float j=float(i);h=hasard(vec2(j*2.3+1.,j*1.7+3.));
  vec2 p=tourne(o,(j+h.x*.8)*.3927)-vec2(0.,.4+(1.+portee*h.y)*fuite);
  float L=(.5+.55*h.x)*(1.-fuite*fuite);
  return L<.05 ? -9. : (1.-abs(p.y)/L)*(.07+.07*h.y)*(1.-fuite)-abs(p.x);
}
// l'étoile du choc : ses pointes inégales, une fois sur seize ; la distance à son bord
float etoile(vec2 o,float graine,float ample){
  float ro=length(o),tour=atan(o.x,o.y)*2.546+16.,pointe=abs(fract(tour)-.5)*2.,longue=hasard(vec2(mod(floor(tour),16.),graine)).x;
  return (.5+(.4+ample*longue)*pointe*pointe*pointe)*smoothstep(0.,.05,heurt)*(1.-smoothstep(.1,.55,heurt))-ro;
}
`,Lr=`
// l'anneau k : x, son rayon autour de l'adversaire ; y, sa force. Il se resserre pendant la charge ; après la victoire, d'autres suivent sans relâche
vec2 anneau(int k,float part,float gagne,float t){
  float j=float(k),u=k<6 ? part*1.25+1.1*gagne-j*.2 : fract(t*.4+j*.3333);
  return vec2(mix(7.2,.5,clamp(u,0.,1.)),smoothstep(0.,.1,u)*(1.-smoothstep(.84,1.,u))*(k<6 ? 1. : smoothstep(.45,.8,gagne)));
}
const vec2 ovale=vec2(.56,1.);                                                   // les anneaux embrassent la largeur du terrain
// de combien décaler la lecture au point q, vu du Pokémon ; v : l'adversaire ; houle, etreinte : de 0 à 1
vec2 distorsion(vec2 q,vec2 v,float part,float gagne,float houle,float etreinte,float t){
  vec2 o=q-v;float ro=length(o*ovale)+1e-3;
  vec2 d=houle*vec2(.5*sin(q.y*1.6-t*2.3+.7*sin(q.x*.45)),.42*sin(q.x*.95+t*1.7+q.y*.5)+.16*sin(q.x*2.1-t*2.9));
  for(int k=0;k<9;k++){vec2 a=anneau(k,part,gagne,t);float x=(ro-a.x)/.62;d-=o/ro*x*exp(-x*x)*a.y*1.15*min(1.,ro);}
  return d+o*etreinte*(2.1*exp(-ro*ro*.3)+.4*exp(-ro*ro*.06));
}
`,Rr=(e,t)=>[0,3].filter(n=>jr(e,t)*1.25-n*.2>.1).length,zr=Ir+Lr+`
const vec3 nuit=vec3(.032,.018,.085),prune=vec3(.085,.03,.18),violet=vec3(.34,.07,.58),fuchsia=vec3(.9,.13,.82),rose=vec3(1.,.5,.95),pale=vec3(1.,.9,1.),cyan=vec3(.3,.6,1.),orange=vec3(1.,.42,.3);
// une onde d'énergie autour de d = 0, de demi-largeur g : un halo à plat, un corps fuchsia, un bord rose du côté où elle va ; ses franges se séparent en bleu et en orange
void onde(inout vec3 col,float d,float g,float e,float facette,float a,float devant){
  if(g<.006||abs(d)>g*2.6+.2)return;
  float x=abs(d);
  pose(col,violet,franc(g*1.9+.07-x,e)*.34*a,devant);
  pose(col,cyan,franc(.016+.05*g-abs(d-g*1.12-.012),e)*.6*a,devant);pose(col,orange,franc(.016+.05*g-abs(d+g*1.12+.012),e)*.6*a,devant);
  vec3 f=mix(fuchsia*.72,fuchsia,franc(facette-.35,.02));f=mix(f,mix(fuchsia,rose,.5),franc(facette-.72,.02));
  f=mix(f,rose,franc(g*.62-abs(d+g*.25),e)*step(g,.1));f=mix(f,pale,franc(min(.035,g*.3)-abs(d+g*.62),e));
  pose(col,f,franc(g-x,e)*a,devant);
}
vec3 element(Champ c){
  c.q=droit();
  vec2 v=vise(),moi=sens>0. ? cartes.xy : cartes.zw,o=c.q-v;
  float e=pas(),r=length(c.q),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),part=assaut(c.n),tenue=1.-smoothstep(0.,.5,perdu),ici=ligne(gagne),loin=.3+9.5*smoothstep(0.,.8,c.n)+3.*gagne,coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.;
  chez=c.f;bout=ici;relief=-.3;voile=0.;
  vec3 col=nuit;
  // la surface numérique : un damier et ses lignes, que la pensée tord
  float marge=min(loin-r,c.f+.1+1.2*gagne)-3.*smoothstep(.45,1.,perdu),couche=franc(marge,e),ro=length(o*ovale)+1e-3;
  vec2 w=c.q+distorsion(c.q,v,part,gagne,.35*smoothstep(.2,.8,c.n)+.65*max(part*.6,gagne),max(.35*part,gagne),c.t)*tenue,g=w/vec2(1.2,1.)+.5,maille=fwidth(g),b=.5-abs(fract(g)-.5);
  float serre_=clamp(length(maille)/max(e,1e-4)*.55-.35,0.,1.8),fil=1.-smoothstep(0.,1.,min(b.x/max(maille.x,1e-4),b.y/max(maille.y,1e-4))-.35-.3*serre_);
  float pave=mod(floor(g.x)+floor(g.y),2.),teinte=.5*pave+.55*serre_+.35*exp(-ro*ro*.16)*gagne;
  vec3 sol=aplats(teinte,nuit,mix(nuit,prune,.55),prune,mix(prune,violet,.45),mix(prune,violet,.85),vec4(.2,.62,1.,1.4));
  sol=mix(sol,mix(violet*1.15,mix(fuchsia,rose,.3),clamp(serre_-.15,0.,1.)),fil*.95);
  float rond=abs(length(w-v*.5)-.95);sol=mix(sol,mix(violet,rose,.35),(1.-smoothstep(.5,1.5,rond/max(fwidth(rond),1e-4)*.7))*.8);   // le cercle central, tordu avec le reste
  pose(col,sol,couche*.93,-.3);
  onde(col,marge-.05,.035,e,.5,smoothstep(.02,.2,c.n)*(1.-gagne),-.25);
  // l'éveil : des croissants s'ouvrent autour de lui et partent vers l'avant
  float eveille=smoothstep(0.,.12,c.n)*(1.-smoothstep(.45,.75,c.n));
  if(eveille>.02)for(int k=0;k<7;k++){
    float j=float(k);vec2 h=hasard(vec2(j*1.3+2.,5.));
    float d=croissant(c.q-vec2(0.,1.4*c.n*h.x),.5+.9*h.y+(1.2+1.6*h.x)*c.n,(mod(j*2.4,4.6)-2.3)+c.n*(h.y>.5 ? 1.2 : -1.2),.4+.65*h.y,(.07+.08*h.x)*eveille);
    pose(col,violet,franc(d+.07*eveille,e)*.4,.5);pose(col,mix(fuchsia,pale,franc(d-.035,e)),franc(d,e),.5);
  }
  // la distorsion : de longs rubans sinueux traversent le terrain et avancent
  for(int k=0;k<5;k++){
    float j=float(k),u=fract(j*.2+c.t*.13);vec2 h=hasard(vec2(j,8.));
    float p1=c.q.x*.52+h.x*6.3+c.t*.8,p2=c.q.x*1.2-c.t*1.3+h.y*6.3,y=mix(-3.6,ici+.35,u)+.5*sin(p1)+.2*sin(p2),pente=.26*cos(p1)+.24*cos(p2);
    float g=(.025+.13*carre(.5+.5*sin(c.q.x*.62+h.y*9.+c.t*.9)))*smoothstep(0.,.25,u)*(1.-smoothstep(.75,1.,u))*smoothstep(.35,.9,c.n)*smoothstep(0.,1.5,loin-r)*(1.-.7*max(part,gagne))*(1.-smoothstep(.1,.6,perdu));
    onde(col,(c.q.y-y)/sqrt(1.+pente*pente),g,e,hasard(vec2(floor(c.q.x*.8+j*.37),j)).x,couche,.1);
  }
  // la compression : lancés avec la charge, des anneaux se resserrent sur l'adversaire
  float cap=dot(o,-v)/max(length(o)*length(v),1e-3),pousse=length(o*ovale*ovale)/ro;
  for(int k=0;k<9;k++){
    vec2 a=anneau(k,part,gagne,c.t);if(a.y<.02)continue;
    float j=float(k),ouvre=smoothstep(-.75,.1,cap+1.9*smoothstep(3.2,1.1,a.x)),gros=mod(j,3.)<.5 ? 1. : .42;
    float g=a.y*ouvre*(.04+.4*gros*pow(.5+.5*cap,1.3)*(.35+.65*smoothstep(.4,3.4,a.x)))*(1.-perdu);
    onde(col,(ro-a.x)/max(pousse,.2),g,e,hasard(vec2(floor((atan(o.x,o.y)+3.1416)*3.5+j*.31),j+4.)).x,1.,rang(.86,v.y-a.x*.6));
  }
  // des traits de pensée filent droit vers lui
  float vif=smoothstep(0.,.25,part)*(1.-smoothstep(.15,.7,heurt))*(1.-perdu);
  if(vif>0.){
    float t=rayons(c.q,26.,.31,0.),n=hasard(vec2(floor(atan(c.q.x,c.q.y)*4.138+.31),3.)).x,avance=fract(n*7.+c.t*1.6)*9.;
    pose(col,mix(fuchsia,pale,.5),franc((.012+.012*r)*vif*smoothstep(2.4,0.,abs(r-avance))-t,e)*step(.45,n)*step(.7,r)*step(-.2,c.q.y),rang(.8,ici));
  }
  // l'impact : une étoile, son onde, des éclats
  if(coup>0.){
    vec2 q=vDalle-impact;float s=etoile(q,11.,2.6),fuite=1.-carre(coup),x=length(q)-.4-4.6*fuite;
    onde(col,x,.13*coup,e,.5,coup,1.);
    pose(col,violet,franc(s+.16,e)*.45,1.);pose(col,mix(fuchsia,mix(rose,pale,franc(s-.34,e)),franc(s-.14,e)),franc(s,e)*.94,1.);
    for(int i=0;i<16;i++){vec2 h;float d=lance(q,i,fuite,3.6,h);pose(col,mix(fuchsia,pale,franc(d-.04,e)),franc(d,e),1.);}
  }
  return col;
}`,Br=Ir+`
const vec3 encre=vec3(.03,.012,.09),nuit=vec3(.055,.028,.16),sombre=vec3(.13,.06,.34),brume=vec3(.25,.12,.58),violet=vec3(.45,.22,.93),lilas=vec3(.75,.55,1.),pale=vec3(.95,.89,1.);
// deux yeux en amande, penchés l'un vers l'autre. p : à l'écran ; L : leur écart ; ouvre : de 0 à 1
void yeux(inout vec3 col,vec2 p,float L,float ouvre,float vu,float e,float devant){
  if(ouvre*vu<.02||dot(p,p)>L*L*2.)return;
  float x=abs(p.x)-L*.58,u=x/(L*.44),y=p.y+.5*x,h=L*.3*ouvre*(1.-u*u)*(1.+.35*u),d=min(h*.42+y,h-y-.12*L*ouvre*(1.-u*u))*.85;
  pose(col,brume,franc(d+.11*L,e)*.5*vu,devant);pose(col,violet,franc(d+.045*L,e)*.8*vu,devant);
  pose(col,mix(lilas,pale,franc(d-.03*L,e)),franc(d,e)*vu,devant);
}
// deux formes n'en font qu'une, sans couture ; k : sur quelle longueur elles se fondent
float soude(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
// un doigt décharné : trois phalanges depuis a, la dernière en griffe. La distance à son bord, positive dedans ; t : de 0, sa racine, à 1, sa pointe
float doigt(vec2 p,vec2 a,float angle,float L,float pli,float R,out float t){
  float tout=-9.,pres=-9.;t=0.;
  for(int k=0;k<3;k++){
    float j=float(k),l=L*(1.-.12*j);vec2 u=vec2(sin(angle),cos(angle)),q=p-a;
    float s=clamp(dot(q,u)/l,0.,1.),x=R*(k<2 ? (1.-.16*(j+s))*(.8+.3*carre(2.*s-1.)) : .74*pow(1.-s,.9))-length(q-u*s*l);
    if(x>pres){pres=x;t=(j+s)/3.;}
    tout=soude(tout,x,.03);a+=u*l;angle+=pli;
  }
  return tout;
}
// une main de fumée, sans trait ni aplat : un bord qui luit, un cœur presque vide, et derrière elle une traîne noire et violette. p : depuis son poignet, y vers le bout des doigts ; T : sa taille ; cote : le côté du pouce ; ferme : de 0, ouverte, à 1, refermée ; vu : sa présence ; ronge : elle se dissipe
void poigne(inout vec3 col,vec2 p,float T,float cote,float ferme,float vu,float ronge,float t,float devant){
  if(T<.2||vu<.02||ronge>.98||p.y>T*1.7||p.y<-T*1.8||abs(p.x)>T*1.4)return;
  p/=T;p.x*=cote;
  // la fumée coule des griffes vers le poignet : elle ronge peu les doigts, et défait l'avant-bras
  float bas=max(-p.y,0.);
  vec4 large=bruit(p*vec2(.3,.17)+vec2(T*.7,t*.1)),fin=bruit(p*vec2(.8,.42)+(large.rg-.5)*.4+vec2(T*.3,t*.19));
  vec2 q=p+(large.rg-.5)*(.035+.36*bas+.6*ronge)+(fin.rg-.5)*(.02+.16*bas+.3*ronge);
  float s=clamp(q.y/.27,0.,1.),paume=mix(.1,.205,s*s*(3.-2.*s))-length(q-vec2(0.,.26*s)),bras=.1+.09*bas-abs(q.x)-.5*carre(max(q.y+.02,0.)*3.);
  float tout=soude(paume,bras,.12),bord_=0.,griffe=0.,cache=0.,creux=tout;
  for(int k=0;k<4;k++){
    float j=float(k),z,d=k<3 ? doigt(q,vec2(0.,.25)+.18*vec2(sin(j*.78-.92),cos(j*.78-.92)),j*mix(.36,.3,ferme)-.6-.12*ferme+.06*sin(t*2.2+j*1.3)*(1.-ferme),.37-.02*j*j+.01*j,.24+.03*j+.52*ferme,.084-.005*j,z)
                             : doigt(q,vec2(.1,.08),1.25,.29,-.3-.42*ferme,.085,z);   // les doigts se cambrent tous du même côté, comme une serre ; le pouce leur fait face
    tout=soude(tout,d,.035);
    float net_=smoothstep(.08,.34,z),plein=smoothstep(-.004,.016,d)*net_;   // un doigt cache le bord de ceux qui passent derrière lui
    bord_=max(bord_*(k<3 ? 1. : 1.-plein),exp(-carre((d-.005)/(.01+.009*(1.-z))))*net_*(.5+.5*z)*(k<3 ? 1.-cache : 1.));griffe=max(griffe,smoothstep(.6,1.,z)*smoothstep(-.012,.03,d)*(k<3 ? 1.-cache : 1.));
    creux=mix(creux,d,plein*(1.-cache));cache=max(cache,plein);
  }
  bord_=max(bord_,exp(-carre(tout/(.016+.05*bas)))*(.55-.3*min(bas,1.))*(1.-cache));creux=max(creux,0.);
  float fil=smoothstep(.38,.7,fin.b),reste=vu*smoothstep(1.6,.15,bas)*(1.-smoothstep(.45,.95,ronge)),flou=.014+.09*bas+.12*ronge,corps=smoothstep(-flou,flou,tout-.12*ronge*fin.b),dehors=min(tout,0.);
  pose(col,encre,exp(dehors*5.)*smoothstep(.3,.6,.5*fin.r+.5*large.g)*(.8-.6*corps)*(1.-.75*voile)*reste,devant);   // dans la brume, déjà sombre, elle n'éteint pas les yeux
  pose(col,brume,exp(dehors*13.)*(.12+.36*fil)*reste,devant);
  pose(col,mix(encre,brume,.12+.6*fil*(1.-.6*smoothstep(.02,.09,creux))),corps*(.4+.3*fil)*reste,devant);
  pose(col,violet,corps*(1.-smoothstep(-.02,mix(.17,.075,cache),creux+.16*(fin.r-.5)*(1.-cache)))*(.2+.4*smoothstep(.3,.7,fin.g))*reste,devant);
  pose(col,mix(violet,lilas,.35+.5*griffe),bord_*(.5+.6*smoothstep(.3,.65,fin.g))*reste,devant);
  pose(col,mix(lilas,pale,.45),griffe*.5*reste,devant);
}
// deux mains géantes, chacune depuis son coin : grandes ouvertes pendant la charge, elles se referment au choc, les doigts par-dessus l'adversaire et le pouce par-dessous, sans jamais se croiser. serre : de 0 à 1, elles se referment
uniform float flanc;
const int MAINS=2;
void saisie(int i,float n,float part,float gagne,float perdu,float t,out vec2 poignet,out float T,out float angle,out float ferme,out float vu){
  float j=float(i),cote=1.-2.*j,va=part*part*(3.-2.*part),serre=smoothstep(.02,.45,heurt)*step(1e-4,heurt)*(1.-perdu),bat=.5+.5*sin(t*2.6+j*.8);
  T=3.5*clamp(flanc/5.5,.6,1.);angle=cote*mix(.7,1.2,serre);ferme=serre*(.86+.14*bat);
  vec2 cap=vec2(sin(angle),cos(angle)),flanc=vec2(cap.y,-cap.x)*cote,tient=vec2(mix(.1,.24,serre),mix(1.05,1.1,serre));
  poignet=vise()-vec2(cote*mix(1.5,.35,serre),.35)*T/3.5-(cap*tient.y+flanc*tient.x)*T-cap*T*(.97*(1.-va)+.46*perdu);
  vu=mix(.3*smoothstep(.6,1.,n),1.,smoothstep(0.,.25,part));
}
vec3 element(Champ c){
  vec4 remous=bruit(c.q*vec2(.045,.08)+vec2(c.t*.018,-c.t*.05));
  c.q=droit();
  vec2 moi=sens>0. ? cartes.xy : cartes.zw,g=c.q+(remous.rg-.5)*vec2(4.6,3.);
  float e=pas(),r=length(c.q),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),part=assaut(c.n),ici=ligne(gagne),loin=.4+9.5*smoothstep(0.,.8,c.n)+3.*gagne,coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.;
  chez=c.f;bout=ici;relief=-.3;voile=0.;
  vec3 col=nuit;
  // la brume, noire et violette, sans contour : elle s'épaissit, se déchire, et laisse deviner le terrain
  float marge=min((loin-r)*.8,c.f+.35+1.2*gagne)+(remous.r-.5)*1.8+(remous.b-.5)*.6-3.2*smoothstep(.4,1.,perdu),nappe=smoothstep(-.35,.8,marge);
  vec4 large=bruit(g*vec2(.04,.1)+vec2(-c.t*.012,-c.t*.05)),fin=bruit(g*vec2(.1,.22)+(large.rg-.5)*.6+vec2(c.t*.015,-c.t*.085));
  float dense=.5*large.r+.5*fin.b,filet=exp(-abs(fin.r-.5)*mix(26.,9.,smoothstep(.3,.7,fin.g)))*smoothstep(.36,.62,large.g);
  pose(col,mix(encre*.6,sombre,smoothstep(.4,.72,dense)),nappe*(.12+.6*smoothstep(-.1,1.1,c.f)*smoothstep(.45,.9,c.n)*(1.-smoothstep(.45,.95,gagne))+.42*smoothstep(.38,.66,.6*large.g+.4*fin.r)),-.3);
  pose(col,brume,nappe*smoothstep(.45,.8,dense)*.3,-.2);pose(col,mix(brume,violet,.25+.4*filet),nappe*filet*(.3+.45*fin.b),-.2);
  // les yeux s'ouvrent, l'un après l'autre ; ceux du vainqueur gagnent l'autre moitié
  for(int i=0;i<11;i++){
    float j=float(i),autre=step(6.5,j);vec2 h=hasard(vec2(j*1.31+4.,sens+6.));
    vec2 ou=autre<.5 ? vec2((j-3.)*2.15+1.1*(h.x-.5),-1.9+2.2*h.y) : vec2((j-8.5)*3.7+1.2*(h.x-.5)+vise().x,vise().y-.7+1.9*h.y);
    float L=.34+.7*h.x*h.x+.2*mod(j,2.),nait=autre<.5 ? smoothstep(.22+.05*mod(j*3.,7.),.42+.05*mod(j*3.,7.),c.n)*(1.-smoothstep(.1,.5,perdu)) : smoothstep(.3+.08*(j-7.),.5+.08*(j-7.),gagne);
    float cligne=1.-pow(max(0.,sin(c.t*(.9+.6*h.y)+h.x*20.)),40.);
    vec2 p=vDalle-moi-(ou+vec2(.12*sin(c.t*.8+j),.1*cos(c.t*.7+j*2.)))*sens;
    yeux(col,p,L,nait*cligne,min(1.,nait*1.5),e,autre>.5 ? rang(.7,ou.y) : -.1);
  }
  // les mains
  for(int i=MAINS-1;i>=0;i--){
    vec2 poignet;float T,a,ferme,vu;saisie(i,c.n,part,gagne,perdu,c.t,poignet,T,a,ferme,vu);
    if(vu<.02)continue;
    vec2 p=c.q-poignet;if(dot(p,p)>T*T*4.)continue;
    poigne(col,tourne(p,-a),T,1.-2.*float(i),ferme,vu,smoothstep(0.,.7,perdu),c.t+float(i),rang(.86+.004*float(i)+.09*smoothstep(0.,.3,heurt)*step(1e-4,heurt),poignet.y+.55*T*cos(a)));
  }
  // la saisie : une étoile violette, et des lambeaux qui s'en arrachent
  if(coup>0.){
    vec2 q=vDalle-impact;float s=etoile(q,5.,2.9),fuite=1.-carre(coup);
    pose(col,violet,exp(min(s,0.)*4.)*.55*coup,1.);pose(col,mix(lilas,pale,smoothstep(.1,.6,s)),smoothstep(-.06,.22,s)*.85,1.);
    for(int i=0;i<16;i++){
      float j=float(i);vec2 h=hasard(vec2(j*1.7+2.,8.));
      float d=croissant(tourne(q,j*.3927+h.x)-vec2(0.,.6+(1.2+3.*h.y)*fuite),.3+.5*h.x,(h.y-.5)*2.,.9,.16*coup);
      pose(col,mix(encre,violet,h.x),smoothstep(-.06,.09,d)*.65*coup,1.);
    }
  }
  return col;
}`,Vr=Ir+`
const vec3 noir=vec3(.012,.004,.02),suie=vec3(.04,.012,.055),prune=vec3(.15,.03,.15),lie=vec3(.34,.03,.17),carmin=vec3(.86,.05,.24),vif=vec3(1.,.27,.42);
// une rangée de cornes recourbées, une par unité de p.x, dressées vers p.y ; tour : au bout de combien elle se répète. La distance au bord, positive dedans ; z : la hauteur dans la corne ; cote : de −1 à 1, en travers
float cornes(vec2 p,float graine,float t,float penche,float tour,out float z,out float cote){
  float mieux=-p.y;z=0.;cote=0.;float i0=floor(p.x);
  for(int n=-2;n<=2;n++){
    float i=i0+float(n);vec2 h=hasard(vec2(mod(i,tour),graine));
    float H=(.38+.95*h.x*h.x+.3*h.y)*(.88+.12*sin(t*2.6+h.y*6.3)),k=clamp(p.y/H,0.,1.);
    float axe=i+.5+(h.y-.5)*.5+penche*H*(.25*k+.75*k*k),large=.66*pow(1.-k,1.25)*(.75+.45*h.y),x=p.x-axe,d=(large-abs(x))*.8-max(p.y-H,0.);
    if(d>mieux){mieux=d;z=k;cote=x/max(large,.01);}
  }
  return mieux;
}
// la lueur qui couve derrière une nappe : du prune au lie-de-vin vers le dedans ; c'est sur elle que le noir se découpe
void rougeoie(inout vec3 col,float d,float a,float e,float devant){
  vec3 f=mix(prune*.95,mix(prune,lie,.5),franc(d-.14,e));f=mix(f,lie*.92,franc(d-.36,e));f=mix(f,mix(lie,carmin,.3),franc(d-.7,e));
  pose(col,f,franc(d,e)*a,devant);
}
// une nappe d'ombre, noire, ourlée de carmin sur la crête de ses cornes ; ech : l'échelle de d
void ombre_(inout vec3 col,float d,float z,float cote,float ech,float lueur,float a,float e,float devant){
  d*=ech;
  pose(col,prune*.8,franc(d+.13*lueur,e)*.8*a*step(.01,lueur),devant);
  if(d<-e)return;
  float jour=smoothstep(.12,-.45,cote),ourlet=(.015+.2*z*(1.1-z)+.03*z)*jour;
  vec3 f=mix(noir,suie,franc(d-.6,e));f=mix(f,prune,franc(ourlet*2.4-d,e)*step(.02,ourlet));f=mix(f,lie,franc(ourlet*1.6-d,e)*step(.02,ourlet));f=mix(f,carmin,franc(ourlet-d,e));f=mix(f,vif,franc(ourlet*.4-d,e)*step(.05,ourlet));
  pose(col,f,franc(d,e)*a,devant);
}
vec3 element(Champ c){
  vec4 remous=bruit(c.q*vec2(.05,.07)+vec2(c.t*.02,-c.t*.07));
  c.q=droit();
  vec2 v=vise(),o=c.q-v;
  float e=pas(),r=length(c.q),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),part=assaut(c.n)*(1.-.6*perdu),ici=ligne(gagne),coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.;
  chez=c.f;bout=ici;relief=-.3;voile=0.;
  vec3 col=noir;
  float large=abs(c.q.x);
  // elle absorbe la lumière : devant la marée, le terrain s'éteint
  float eteint=smoothstep(-.4,1.6,ici-1.+3.4*part+2.*gagne-c.q.y-.12*large+(remous.r-.5)*2.);
  pose(col,noir,eteint*(.34*part+.4*gagne)*(1.-perdu),rang(.62,ici));
  // la marée : des nappes noires montent de derrière lui, se recouvrent, et avancent sans cesse
  float monte=smoothstep(0.,.92,c.n),sommet=mix(-3.9+1.9*exp(-c.q.x*c.q.x*.35),ici-2.15,monte)+1.85*part+.8*gagne-2.6*perdu+.4*sin(c.q.x*.55+c.t*.6)+(remous.g-.5)*.7,cours=c.t*.6,f0=fract(cours);
  for(int k=0;k<5;k++){
    float j=float(k),id=mod(j-floor(cours),61.),base=sommet-(j-f0)*1.3,z,x;   // id suit la nappe quand elle avance d'un rang
    float S=1.55+.65*hasard(vec2(id,2.)).x,vie=k==0 ? 1.-f0 : 1.;
    vec2 p=vec2(c.q.x+id*3.7,c.q.y-base+.25*sin(c.q.x*.8+id*2.))/S;p.y*=.66/max(vie,.08);
    float penche=clamp(c.q.x*.5,-1.,1.),d=cornes(p,id,c.t,.95*penche+.2*sin(id),997.,z,x);
    float z2,x2,d2=cornes(p*vec2(.8,.85)+vec2(id*2.3+.4,-.1),id+17.,c.t,.9*penche+.2*sin(id+1.),997.,z2,x2);
    rougeoie(col,d2*S*max(vie,.2),.95*vie,e,rang(k==0 ? .6 : .68,min(base,ici)));
    ombre_(col,d,z,x,S*max(vie,.2),vie,.97,e,rang(k==0 ? .6 : .68,min(base,ici)));
    // la charge : de grandes lames d'ombre bondissent sur l'adversaire, du centre aux bords ; leur pied reste sous les nappes suivantes
    if(k==1)for(int i=0;i<7;i++){
      float n=float(i),bras=mod(n,2.)*2.-1.,m=ceil(n*.5);vec2 h=hasard(vec2(n*1.7+1.,sens+5.));
      float va=smoothstep(.05*m,.7+.07*m,part)*(1.-smoothstep(.2,.8,perdu));if(va<=0.)continue;
      vec2 pied=vec2(bras*2.15*m+.6*(h.x-.5)+.3*v.x*step(.5,m),min(ici,1.5)-2.+.6*h.y),cap=i==0 ? normalize(v) : normalize(normalize(v-pied)*.8+vec2(bras*.1,.55));
      float L=(i==0 ? 3.1 : 2.7+1.3*h.x)*va+1.2*gagne;vec2 q=tourne(c.q-pied,-atan(cap.x,cap.y));
      float y=q.y/max(L,.01);if(y<-.2||y>1.05||abs(q.x)>2.)continue;
      float s=h.y>.5 ? 1. : -1.,x=q.x-s*.7*(sin(clamp(y,0.,1.)*2.7)-.2*y),R=(.44+.2*h.x)*pow(max(1.-y,0.),.85)*smoothstep(-.2,.3,y),d=(R-abs(x))*.85;
      ombre_(col,d,clamp(y*1.1,0.,1.),x/max(R,.01),1.,.6,.98,e,rang(.82,pied.y+.5*L*cap.y));
    }
  }
  // naissance : des croissants d'ombre s'enroulent autour de lui
  float eveille=smoothstep(0.,.12,c.n)*(1.-smoothstep(.45,.75,c.n));
  if(eveille>.05)for(int k=0;k<6;k++){
    float j=float(k);vec2 h=hasard(vec2(j*1.9+1.,3.));
    float d=croissant(c.q-vec2(0.,1.6*c.n*h.y),.5+.3*j+(1.+1.8*h.y)*c.n,(h.x-.5)*4.+c.n*(h.y>.5 ? 1.6 : -1.6),.6+.7*h.y,(.13+.1*h.x)*eveille);
    pose(col,prune,franc(d+.07*eveille,e)*.7,.5);pose(col,carmin,franc(d,e),.5);
    pose(col,noir,franc(croissant(c.q-vec2(0.,1.6*c.n*h.y)+vec2(.05,.07)*sens,.5+.3*j+(1.+1.8*h.y)*c.n,(h.x-.5)*4.+c.n*(h.y>.5 ? 1.6 : -1.6),.6+.7*h.y,(.13+.1*h.x)*eveille),e),.5);   // la lumière n'ourle qu'un côté
  }
  // vainqueur, il se referme sur le vaincu : trois couronnes de crocs convergent
  if(gagne>0.){
    float ro=length(o*vec2(.8,1.)),a=atan(o.x,o.y);
    float z0,x0,foyer=cornes(vec2(a*17./6.2832+51.,(ro-.7*gagne)/.72),23.,c.t*1.5,.35,17.,z0,x0)*.72;   // le foyer : des pointes carmin, sous la première couronne
    float z1,x1,halo_=cornes(vec2(a*13./6.2832+39.,(ro-1.6*gagne)/1.),29.,c.t,.45,13.,z1,x1);
    pose(col,lie*.72,franc(halo_,e)*.92,rang(.8,v.y));pose(col,lie*1.2,franc(foyer+.2,e)*gagne,rang(.8,v.y));pose(col,carmin*.85,franc(foyer,e)*gagne,rang(.8,v.y));
    for(int k=0;k<3;k++){
      float j=float(k),N=17.-2.*j,serre_=1.-carre(1.-clamp(gagne*1.25-.12*(2.-j),0.,1.)),R=mix(8.5,2.75+1.25*j,serre_),S=6.2832*R/N,z,x;
      vec2 p=vec2(a*N/6.2832+j*.37+.15*sin(c.t*.7+j)+N*4.,(R-ro)/S*.62);
      float d=cornes(p,j+31.,c.t,.95,N,z,x);
      d=min(d,(ro-R+2.9)/S);                                                      // chaque couronne a son épaisseur : au-delà, la marée
      ombre_(col,d,z,x,S,.7,.97*smoothstep(0.,.2,gagne),e,rang(.88,v.y));
    }
  }
  // des échardes carmin filent dans le courant
  for(int i=0;i<12;i++){
    float j=float(i);vec2 h=hasard(vec2(j*2.1+1.,4.));
    float u=fract(h.x*5.+c.t*(.35+.3*h.y)),y=mix(-2.6,ici+.6+2.6*part,u);vec2 q=tourne(c.q-vec2((j-5.5)*1.35+1.2*(h.x-.5),y),-.5*(j-5.5)*.16);
    float vie=sin(u*3.1416)*smoothstep(.4,.9,c.n)*(1.-perdu),L=(.25+.35*h.y)*vie;if(L<.04||dot(q,q)>L*L*1.3)continue;
    float d=(1.-abs(q.y)/L)*.075*(.6+h.x)-abs(q.x+.35*q.y*q.y/L*(h.y-.5));
    pose(col,noir,franc(d+.018,e),rang(.9,y));pose(col,mix(carmin,vif,franc(d-.025,e)),franc(d,e),rang(.9,y));
  }
  // l'impact : une gerbe de pétales noirs, au cœur carmin
  if(coup>0.){
    vec2 q=vDalle-impact;float s=etoile(q,9.,3.),fuite=1.-carre(coup);
    pose(col,lie,franc(s+.24,e)*.7,1.);pose(col,noir,franc(s+.1,e),1.);pose(col,mix(carmin,mix(vif,vec3(1.,.72,.74),franc(s-.5,e)),franc(s-.24,e)),franc(s,e)*.95,1.);
    for(int i=0;i<16;i++){vec2 h;float d=lance(q,i,fuite,3.8,h);pose(col,carmin,franc(d+.05,e)*step(fuite,.97),1.);pose(col,noir,franc(d+.018,e)*step(fuite,.97),1.);}
  }
  return col;
}`,Hr=Ir+`
uniform float flanc;
// chez elle, tant que l'autre résiste, la signature rend au plateau sa couleur : l'élément adverse ne se voit pas entre ses formes
float tenue(Champ c,float gagne,float perdu){return smoothstep(-.1,1.,c.f)*smoothstep(.45,.85,c.n)*(1.-smoothstep(.45,.95,gagne))*(1.-smoothstep(.1,.8,perdu));}
// une forme aux bords fondus ne passe devant l'autre élément que là où elle se voit : sinon, son halo le découperait d'un trait
void voilee(inout vec3 col,vec3 f,float a,float devant){pose(col,f,a,mix(-.1,devant,smoothstep(.1,.28,a)));}
// de quel côté (1 ou -1) l'attaque contourne les Pokémon : à l'opposé de l'adversaire, sauf si le bord du terrain est trop près (en portrait)
float contourne(vec2 v){float k=v.x>=0. ? -1. : 1.,x=k*sens*(sens>0. ? cartes.x : cartes.z);return x>0.&&flanc-x<3. ? -k : k;}
// l'invasion : x, de 0 à 1, pendant que le vainqueur repousse le vaincu ; y, de 0 à 1, pendant qu'il s'installe (front reflue alors de 15 %, original.ts)
vec2 invasion(float gagne){return vec2(1.-sqrt(max(0.,1.-gagne)),step(.999,gagne)*clamp((1.-avance/max(abs(victoire),.01))/.15,0.,1.));}
`,Ur=Hr+`
const vec3 nuit=vec3(.04,.055,.11),ardoise=vec3(.27,.31,.45),acier=vec3(.42,.5,.67),argent=vec3(.6,.7,.87),pale=vec3(.77,.87,.98),blanc=vec3(.97,.99,1.);
// un souffle, de sa queue (y = 0) à sa tête (y = L), courbé : un bord vif du côté bombé, l'autre fondu, brossé dans sa longueur. g : sa demi-largeur
void souffle(inout vec3 col,vec2 p,float L,float courbe,float g,vec3 teinte,float a,float graine,float e,float devant){
  float s=p.y/L;if(a<.02||s<0.||s>1.)return;
  float w=max(g*2.1*pow(s,.8)*pow(1.-s,.55),.002),x=(p.x-courbe*4.*s*(1.-s))*sign(courbe),d=w-abs(x);if(d<-.02)return;
  float brosse=bruit(vec2(x*.7+graine,s*.09+graine*3.)).b,fil=bruit(vec2(x*1.5+graine*5.,s*.07+graine)).b,plein=mix(.3,1.,smoothstep(-1.1,.3,x/w+(brosse-.5)*2.6))*smoothstep(0.,.3,s);
  d-=w*2.2*smoothstep(.42,.75,fil+.35*(.45-s));                                  // des filets d'air s'en détachent, vers la queue
  voilee(col,mix(teinte*.86,teinte*1.12,smoothstep(.35,.65,brosse)),smoothstep(-.6,1.4,d/e*.35)*plein*a,devant);
}
// une lame d'air, de sa traîne (y = 0) à sa pointe (y = 1) : un long dos à peine bombé, une tête effilée vers l'avant, un ardillon tourné vers l'arrière. Positive dedans ; b : sa cambrure
float lame(vec2 p,float b){
  float y=clamp(p.y,0.,1.),dos=p.x+.4*b*y*(1.-y),face=.13*b*(1.-y)-p.x,creux=p.x*.86+(y-.66)*.5;
  float ventre=y>.66 ? face : max(.095*b*pow(y/.66,1.5)-.4*b*y*(1.-y)-p.x,min(face,creux));
  return min(dos,ventre)-9.*abs(p.y-y);
}
void tranche(inout vec3 col,vec2 p,float L,float b,float a,float e,float devant){
  p/=L;p.x*=1.32;if(a<.02||p.y<-.12||p.y>1.1||abs(p.x)>.4)return;
  e/=L;float d=lame(p,b),dos=p.x+.4*b*p.y*(1.-p.y);
  voilee(col,acier,exp(-carre((p.x+.2*b*p.y*(1.-p.y)-.05*b)/.1))*.5*a*smoothstep(-.1,.45,p.y)*smoothstep(1.08,.7,p.y),devant);                              // le souffle qu'elle entraîne
  vec3 f=mix(pale*.9,pale,smoothstep(.2,.75,p.y));f=mix(blanc,f,smoothstep(.12,.42,p.y));f=mix(f,argent*1.05,smoothstep(.02,.07,p.x+.02)*smoothstep(.5,.7,p.y)*(1.-smoothstep(.75,.95,p.y))*.6);
  pose(col,f,franc(d,e)*a,devant);
  pose(col,blanc,franc(d,e)*max(franc(.016+.004*p.y-dos,e),franc(.0065-d,e))*a,devant);                           // un liseré, plus fort sur le dos
}
// un éclat d'air : un losange effilé
float eclat(vec2 p,float L){return (1.-abs(p.y)/L)*L*.13-abs(p.x);}
// un tourbillon à plat, de rayon R : trois virgules enroulées, brossées, vives du côté où il tourne. p : depuis son centre ; tour : son angle ; vers : 1 ou -1, son sens
void tourbillon(inout vec3 col,vec2 p,float R,float tour,float vers,vec3 teinte,float a,float graine,float e,float devant){
  float l=length(p),r=l/max(R,.01);if(a<.02||R<.06||r>1.)return;
  float u=(atan(p.x*vers,p.y)+2.1*log(r+.06)-tour)*.4775,bras=floor(u),k=fract(u),h=hasard(vec2(mod(bras,3.),graine*31.)).x;   // trois bras : le raccord de l'angle ne se voit pas
  float large=(.42+.3*h)*pow(sin(3.1416*min(r/(.72+.28*h),1.)),.8),pas_=2.0944*l*.43;                                          // de l'angle à la distance
  float fil=bruit(vec2(k*.35+graine,log(r+.06)*.11+bras*.31)).b,d=(large-k)*pas_-large*pas_*1.5*smoothstep(.45,.75,fil+.3*(.4-r)),plein=smoothstep(0.,large*.9,k);
  voilee(col,mix(teinte*.85,teinte*1.15,plein),smoothstep(-.6,1.4,d/e*.4)*plein*step(k,large)*a,devant);
  voilee(col,blanc,smoothstep(.045,0.,abs(d-.035))*plein*step(k,large)*smoothstep(1.,.5,r)*.6*a,devant);
}
// l'axe du filet d'air i à la hauteur y : il part du Pokémon, ondule et se faufile jusqu'au fond du terrain adverse
float sinue(float i,vec2 h,float y,vec2 v,float ech,float t){
  float o=smoothstep(-.2,2.6,y);
  return ((i-3.)*1.62+.5*(h.x-.5))*ech*o+v.x*o*.35+(.6*sin(y*1.35-t*3.4+h.y*6.3)+.16*sin(y*3.1-t*5.+h.x*6.3))*smoothstep(0.,1.4,y)*ech;
}
vec3 element(Champ c){
  c.q=droit();
  vec2 v=vise(),inv;
  float e=pas(),ech=clamp(flanc/5.5,.6,1.),r=length(c.q),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),part=assaut(c.n),reste=1.-smoothstep(.05,.6,perdu),ici=ligne(gagne),coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.,pose_=smoothstep(.82,1.,part);
  inv=invasion(gagne);chez=c.f;bout=ici;relief=-.3;voile=0.;
  vec3 col=nuit;
  float mene=clamp(part/.82,0.,1.),envahi=max(.3*pose_,smoothstep(.1,.85,inv.x)),milieu=v.y*.5;
  pose(col,nuit,max(.94*tenue(c,gagne,perdu),.62*smoothstep(milieu-1.,milieu+.6,c.q.y)*smoothstep(.15,.8,inv.x)*reste),-.3);
  // le fond de l'air : de larges coups de brosse, pâles ; chez lui d'abord, puis sur tout ce qu'il a pris
  float couche=max(smoothstep(2.6,.6,r)*smoothstep(.1,.7,c.n)*(1.-.6*envahi),smoothstep(.2,.9,inv.x)*smoothstep(-2.5,milieu,c.q.y))*reste;
  vec2 w=vec2(c.q.x/(1.+.1*clamp(c.q.y+1.6,0.,8.)),c.q.y);
  vec4 large=bruit(vec2(w.x*.055+.025*sin(w.y*.5+c.t*.7),w.y*.02-c.t*.2)),fin=bruit(vec2(w.x*.16+(large.r-.5)*.5,w.y*.026-c.t*.42));
  pose(col,mix(ardoise,acier,.4),couche*smoothstep(.5,.72,.62*fin.b+.38*large.g)*.7,.05);
  // l'appel d'air : autour de lui, le vent se met à tourner
  float eveil=smoothstep(.08,.5,c.n)*reste*(1.-.45*mene)*(1.-.6*envahi);
  if(eveil>.02)for(int i=0;i<3;i++){
    float j=float(i),bras=j<.5 ? 0. : j*2.-3.;vec2 h=hasard(vec2(j*2.9+2.,sens+31.));
    vec2 o=vec2(bras*(2.5+.5*h.x)*ech+.25*sin(c.t*1.3+j),-.35-.7*h.y*abs(bras)+.2*cos(c.t*1.7+j)+mene*(.5+.6*abs(bras)));
    tourbillon(col,c.q-o,(j<.5 ? 1.75 : 1.25+.4*h.x)*ech*(.55+.45*eveil),c.t*(1.5+.5*h.y),h.x>.5 ? 1. : -1.,mix(ardoise,acier,.3+.6*h.y),.75*eveil,h.y,e,rang(.4,o.y));
  }
  // la charge : l'air s'infiltre. Des filets partent de lui et se faufilent dans l'élément adverse, tantôt dessous, tantôt dessus ; ils y restent et ne cessent d'avancer
  float passe=smoothstep(.01,.12,part)*reste*(1.-.4*smoothstep(.7,1.,inv.x)-.15*inv.y);
  float cede=min(1.,perdu*4.);                                                   // repoussé, ce qui dépasse la rencontre se dissipe au lieu d'être coupé net
  if(passe>.02)for(int i=0;i<7;i++){
    float j=float(i);vec2 h=hasard(vec2(j*2.3+1.,sens+6.));
    float fond=(v.y+.5+1.7*h.y)*smoothstep(.12*h.x,.86+.14*h.x,mene)+1.5*inv.x,queue=mix(0.,milieu,smoothstep(.05,1.,inv.x)),s=(c.q.y-queue)/max(fond-queue,.05);
    vec2 bec=vec2(sinue(j,h,fond,v,ech,c.t),fond);
    if(s>0.&&s<1.){
      float x=sinue(j,h,c.q.y,v,ech,c.t),pente=(sinue(j,h,c.q.y+.06,v,ech,c.t)-x)/.06,dx=(c.q.x-x)/sqrt(1.+pente*pente),g=(.2+.17*h.x)*ech*pow(s,.5)*pow(1.-s,.35)*2.;
      if(abs(dx)<g*1.7){
        float k=dx/g,fil=bruit(vec2(k*.32+h.x*5.,c.q.y*.035-c.t*.45+h.y)).b,dessus=rang(.62+.4*sin(c.q.y*2.1-c.t*2.+j*2.),c.q.y),vu=passe*smoothstep(0.,.45,s)*(1.-cede*smoothstep(ici-1.6,ici-.3,c.q.y));
        voilee(col,ardoise,smoothstep(1.7,.2,abs(k))*.55*vu,dessus-.12);
        voilee(col,mix(acier,pale,smoothstep(.5,.75,fil)),smoothstep(.36,.6,fil+.22*(1.-k*k)-.1)*smoothstep(1.,.7,abs(k))*.9*vu,dessus);   // des mèches, pas un tuyau
        voilee(col,blanc,smoothstep(.6,.7,fil)*smoothstep(.85,.4,abs(k))*vu,dessus);
      }
    }
    tourbillon(col,c.q-bec,(.5+.3*h.y)*ech*smoothstep(.1,.6,mene),c.t*3.+j,h.x>.5 ? 1. : -1.,argent,passe*(1.-smoothstep(.15,.5,inv.x))*(1.-cede*smoothstep(ici-1.6,ici-.3,bec.y)),h.x,e,rang(.93,bec.y));
  }
  // l'invasion : là où il est entré, l'air s'ouvre en remous étirés, que le souffle emporte jusqu'au fond du terrain adverse ; d'autres les suivent
  if(pose_>.02&&reste>.02)for(int i=0;i<6;i++){
    float j=float(i),k=mod(j*5.,6.),n=.38*j+c.t*(.42+.1*mod(j,3.)),u=fract(n);vec2 h=hasard(vec2(j*3.7+2.+3.*mod(floor(n),7.),sens+12.));
    float ouvre=max(.45*pose_*step(j,1.5),smoothstep(.05+.06*j,.45+.07*j,inv.x))*smoothstep(-.1,.45,u),sens_=h.x>.5 ? 1. : -1.;if(ouvre<.03)continue;
    vec2 o=vec2(((k-2.5)*2.1+.7*(h.y-.5))*ech,mix(milieu-.5,v.y+2.3,u));
    tourbillon(col,tourne(c.q-o,-o.x*.09)*vec2(1.2,.68),(1.+.75*h.y)*ech*ouvre,c.t*(1.9-.6*h.y)+j,sens_,mix(acier,argent,.35+.6*h.x),(.75+.25*h.x)*smoothstep(0.,.18,u)*(1.-smoothstep(.75,1.,u))*reste*mix(1.,.85,inv.y),h.y,e,rang(.8+.015*j,o.y));
  }
  // des souffles filent entre eux, dès la charge : tout le terrain est poussé vers l'adversaire
  float pousse=max(.7*smoothstep(.15,.7,part),smoothstep(.02,.35,gagne))*reste;
  if(pousse>.02)for(int i=0;i<18;i++){
    float j=float(i);vec2 h=hasard(vec2(j*1.7+2.,sens+4.)),g=hasard(vec2(j*3.1+5.,sens+21.));
    float u=fract(h.x*7.+c.t*(.95+.6*h.y)),y=mix(-1.2,v.y+2.4,u),x=((mod(j*7.,18.)-8.5)*.7+.9*(h.y-.5))*ech*mix(.55,1.,smoothstep(-1.5,2.5,y)),L=(2.4+2.6*g.x)*ech;
    vec2 q=tourne(c.q-vec2(x,y-L*.6),-(x*.1+.24*(h.x-.5)));if(q.y<0.||q.y>L||abs(q.x)>1.5)continue;
    souffle(col,q,L,(g.y>.5 ? 1. : -1.)*(.15+.33*g.y),(.09+.24*h.y)*ech,mix(acier,argent,.15+g.x*.8),smoothstep(0.,.2,u)*(1.-smoothstep(.72,1.,u))*pousse*.85,h.x,e,rang(.7,y));
  }
  // les lames sortent des tourbillons et tranchent ce qui reste, sur toute la largeur ; d'autres suivent, sans relâche
  float lances=1.15*(gagne>0. ? inv.x : heurt>0. ? heurt : .54*pose_);
  if(lances>.02&&reste>.02)for(int i=0;i<7;i++){
    float j=float(i),bras=mod(j,2.)*2.-1.,m=ceil(j*.5);vec2 h=hasard(vec2(j*2.3+1.,sens+6.));
    float L=(i==0 ? 3.4 : m<1.5 ? 2.9+.6*h.x : m<2.5 ? 3.3+.9*h.x : 2.3+.5*h.x)*ech,va=(lances-.07-.07*j)/.55,a=smoothstep(0.,.2,va)*(1.-smoothstep(.75,1.,va))*reste;if(a<.02)continue;
    vec2 but=vec2(bras*(2.05*m+.2)*ech+.6*(h.y-.5)+.4*v.x,v.y+.3+1.2*(h.x-.5)),cap=normalize(vec2(bras*(.16*m+.25*(h.y-.4)),1.)),pied=but+cap*(-L*.75+(va-.55)*5.8);
    tranche(col,tourne(c.q-pied,-atan(cap.x,cap.y))*vec2(bras*(h.y>.35 ? 1. : -1.),1.),L,.85+.6*h.y,a,e,rang(.95+.004*j,pied.y+.6*L));
  }
  if(inv.x>.6)for(int i=0;i<7;i++){
    float j=float(i),n=j*.381+c.t*.85,u=fract(n),tour=floor(n);vec2 h=hasard(vec2(j*1.9+tour,sens+9.));
    float L=(1.8+1.6*h.y)*ech,x=(fract(j*.618+tour*.382+.12*h.x)-.5)*11.5*ech,y=mix(-1.4,v.y+2.7,u),a=smoothstep(0.,.2,u)*(1.-smoothstep(.74,1.,u))*smoothstep(.6,.95,inv.x);
    tranche(col,tourne(c.q-vec2(x,y-L*.5),-(x*.1+.26*(h.y-.5)))*vec2(x<0. ? 1. : -1.,1.),L,.8+.7*h.x,a*(.65+.35*h.y),e,rang(.95,y));
  }
  // des éclats, emportés
  float vent=max(smoothstep(.2,.6,part)*(1.-smoothstep(.5,1.,heurt)),smoothstep(.1,.4,inv.x))*reste;
  if(vent>.02)for(int i=0;i<16;i++){
    float j=float(i);vec2 h=hasard(vec2(j*2.7+3.,sens+27.));float u=fract(h.x*5.+c.t*(1.2+.8*h.y)),x=(fract(j*.618)-.5)*12.*ech*mix(.4,1.,u)+.35*sin(u*9.+j),y=mix(-.6,v.y+2.3,u);
    float d=eclat(tourne(c.q-vec2(x,y),-(x*.11+.5*sin(u*7.+j))),.15+.18*h.y);pose(col,mix(argent,blanc,h.x),franc(d,e)*vent*smoothstep(0.,.15,u)*(1.-smoothstep(.8,1.,u)),rang(.9,y));
  }
  // le choc : une lueur brève, et des éclats qui partent
  if(coup>0.){
    vec2 q=vDalle-impact;float s=1.1*smoothstep(0.,.08,heurt)*coup-length(q),fuite=1.-carre(coup),lueur=smoothstep(-1.2,.3,s)*.5*coup;
    voilee(col,argent,lueur,1.);
    for(int i=0;i<16;i+=2){vec2 h;float d=lance(q,i,fuite,3.,h);pose(col,mix(argent,blanc,h.x),franc(d,e),1.);}
  }
  return col;
}`;function Wr(e,t,n){let r=e?-1:1,i=Math.max(0,r*n.victoire),a=Math.max(0,-r*n.victoire),o=1-Math.sqrt(Math.max(0,1-i)),s=_r(t,e,n);return Array.from({length:14},(e,t)=>{let c=t%7;if(t<7){let e=c%2*2-1,t=Math.ceil(c/2),s=Ar(c*2.3+1,r+6)[0];return{passees:+((1.15*(i?o:n.heurt)-.07-.07*c)/.55>.45),taille:a>.3?0:(c?t<2?2.9+.6*s:t<3?3.3+.9*s:2.3+.5*s:3.4)/4.2,cote:r*e*(2.05*t+.2)}}let l=Math.floor(c*.381+s*.85-.35),u=Ar(c*1.9+l,r+9);return{passees:l,taille:o>.6&&u[1]>.62?(1.8+1.6*u[1])/4.2:0,cote:r*(((c*.618+l*.382+.12*u[0])%1+1)%1-.5)*11.5}})}function Gr(e,t,n){let r=e?-1:1,i=Math.max(0,r*n.victoire),a=Math.max(0,-r*n.victoire),o=_r(t,e,n),s=n.heurt>0?1.05+1.927*(1-Math.sqrt(Math.max(0,1-i))):0,c=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};return Array.from({length:11},(e,t)=>{let n=t+1,i=Math.floor(o*(.4+.16*Ar(n,5)[0])+Ar(n,6)[1]-.533),l=Ar(n*1.3+i*7,r+11),u=(n*4%11-5)*.92+.6*(l[0]-.5),d=(l[1]-.5)*2.2-(r<0?.95:-.25),f=c(.1,.7,s*.82-Math.hypot(u*.36,d))*(1-c(.1,.95,a));return{crevees:i,taille:Ar(n*2.3+i,r+12)[0]>.5?(.26+.4*Ar(n,l[0])[0])/.66*f:0,cote:r*u}})}var Kr=Hr+`
const vec3 noir=vec3(.012,.015,.008),terre=vec3(.05,.048,.075),bistre=vec3(.045,.05,.026),mousse=vec3(.17,.185,.11),olive=vec3(.38,.395,.235),reflet=vec3(.5,.52,.32),gris=vec3(.265,.275,.21);
// une volée : un insecte par case, un corps et deux ailes, qui va vers y et tremble. x : sa présence ; y : son tirage
vec2 volee(vec2 p,float maille,float t,float nombre,float e){
  vec2 g=p/maille,i=floor(g),h=hasard(i+3.),k=hasard(i.yx+71.);
  if(h.x>nombre)return vec2(0.);
  vec2 o=tourne(g-i-.5-(k-.5)*.42-.13*vec2(sin(t*(8.+9.*k.x)+h.y*40.),cos(t*(10.+8.*k.y)+h.x*40.)),(k.y-.5)*2.4+.7*sin(t*(5.+6.*h.y)+k.x*20.));e/=maille;
  float corps=.085*(1.-.5*smoothstep(0.,.26,abs(o.y)))-.5*max(abs(o.y)-.2,0.)-abs(o.x),ailes=min(.045-abs(o.y-.05-.75*abs(o.x)),.3-abs(o.x));
  return vec2(max(franc(corps,e),.8*franc(ailes,e))*smoothstep(0.,.1,nombre-h.x),h.y);
}
// la route de l'essaim : appelé, il vient de derrière le Pokémon, le contourne et va se loger sur l'adversaire. x, à la hauteur y ; depart : d'où il vient
float route(float y,vec2 depart,vec2 v,float ech,float t){
  float u=clamp((y-depart.y)/(v.y-depart.y),-.3,1.2);
  return mix(mix(depart.x,depart.x*.75,u),mix(depart.x*.75,v.x,u),u)+.35*ech*sin(y*1.6-t*3.2)*clamp(4.*u*(1.-u),0.,1.);
}
vec3 element(Champ c){
  c.q=droit();
  vec2 v=vise(),q=c.q,jourd=lumiere*sens,inv;
  float e=pas(),ech=clamp(flanc/5.5,.6,1.),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),part=assaut(c.n),ici=ligne(gagne),coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.,chute=smoothstep(.1,.9,perdu),pose_=heurt>0. ? smoothstep(.28,.6,heurt) : smoothstep(.95,1.,part);
  inv=invasion(gagne);chez=c.f;bout=ici;relief=-.3;voile=0.;
  vec3 col=noir;
  pose(col,terre,.94*tenue(c,gagne,perdu),-.3);
  float cote_=contourne(v),mene=clamp(.68*min(part/.82,1.)+.32*smoothstep(0.,.42,heurt)+step(.999,part)*step(heurt,0.),0.,1.),forme=smoothstep(.12,.85,c.n),mange=(.16*pose_+pose_*.56*inv.x+.4*inv.y)*(1.-chute),milieu=v.y*.5;
  v+=vec2(cote_*1.35*ech,.1);                                                    // là où il se loge : juste à côté de l'adversaire, que l'on voie la boule
  vec2 depart=vec2(cote_*3.2*ech,-1.35),B;B.y=mix(depart.y,v.y,mene);B.x=route(B.y,depart,v,ech,c.t);
  // il ronge le terrain adverse, bouchée après bouchée, à partir de l'endroit où il s'est logé ; quelques insectes s'infiltrent plus loin et ouvrent d'autres trous
  float mord=-9.;
  if(mange>.01){
    float m=.66*ech;vec2 z=q+(bruit(q*.23).rg-.5)*.7*ech,g=floor(z/m);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 i=g+vec2(x,y),h=hasard(i+19.),k=hasard(i.yx+5.),o=(i+.5+(h-.5)*.8)*m;
      float loin=length((o-v)*vec2(.6,1.)/ech),tard=loin*.19+.24*(k.x-.5)-.3*step(.9,k.y)*smoothstep(.4,1.5,loin)+.6*max(0.,milieu+.1+.5*(h.x-.5)-o.y);
      mord=max(mord,mix(-.8,m*(1.05+.2*k.y),smoothstep(0.,.16,mange-max(tard,.02)))-length(z-o));
    }
  }
  float bouche=franc(mord,e),ourle=smoothstep(.2,.02,mord)*bouche,dehors=rang(.88,max(q.y,ici));
  if(mord>-.09){
    vec2 z=q-v;float l=length(z),a=atan(z.x,z.y)*.15915;
    vec4 rampe=bruit(vec2(a*3.,l*.09-c.t*.13)),large=bruit(q*.13+vec2(c.t*.05,-c.t*.07));
    float voile_=smoothstep(.42,.72,.55*rampe.b+.45*large.g+.12*ourle);
    pose(col,noir,franc(mord+.06,e)*.96,dehors);                                 // le bord rongé, noir
    pose(col,mix(mix(noir,bistre,.6+.4*large.r),gris,.42*smoothstep(.42,.66,.5*rampe.g+.5*large.b)),bouche*.97,dehors);
    pose(col,mix(mousse,olive,clamp(voile_+.35*(rampe.r-.5),0.,1.)),bouche*max(.7*voile_,.75*ourle)*(.5+.5*rampe.b),dehors);
  }
  // l'essaim : une boule dense qui se forme à l'appel, traverse l'écran avec la charge, une traîne derrière elle, puis se loge
  float serre_=1.-.3*mene*(1.-pose_),R=(1.4+.25*pose_)*ech*forme*(1.-chute)*(1.-.35*inv.x),lache=1.-smoothstep(.2,.8,heurt)*step(1e-4,heurt);
  vec2 p=q-B;float l=length(p*vec2(1.,serre_)),boule=R-l;
  float retard=(B.y-q.y)/(.2+3.6*mene*lache),x=q.x-route(q.y,depart,v,ech,c.t),traine=retard>0.&&retard<1. ? R*.62*(1.-retard)-abs(x)*.85-.55*smoothstep(.55,1.,retard) : -9.;
  float d=max(boule,traine);
  vec2 tourne_=tourne(p,2.6*c.t+1.1*l);vec4 remous=bruit(tourne_*.21+vec2(.3,.7)),grain_=bruit(vec2(x*.5,q.y*.2-c.t*.5));
  float melange_=smoothstep(-.3,.3,boule-traine),brosse=mix(grain_.b,remous.b,melange_),bord=d+(brosse-.5)*.95*min(1.,R)-.9*(1.-min(1.,forme*1.4)),cote=clamp(dot(p,jourd)/max(R,.2),-1.,1.);
  float brume=smoothstep(-.4,.2,bord),coeur=smoothstep(.02,.4,bord)*(1.-smoothstep(.05,.75,cote-.3*pose_+(mix(grain_.g,remous.g,melange_)-.5)*1.7)),devant=rang(-.2+1.14*smoothstep(-.36,.06,bord),B.y);
  if(brume>.004){
    pose(col,mix(mix(mousse,gris,.6),mix(olive,reflet,.45),clamp(.45+.6*cote+1.5*(mix(grain_.r,remous.r,melange_)-.5),0.,1.)),brume*(.62+.5*brosse),devant);
    pose(col,mix(mix(bistre,noir,coeur),gris,.55*smoothstep(.46,.7,brosse)),coeur*.95,devant);   // des volutes gris olive, que l'on voie la masse tourner
  }
  // les insectes : ceux de l'essaim tournent avec lui ; ceux qui accourent de derrière le rejoignent ; ceux qui rongent courent en tous sens
  float appel=.34*exp(-carre(l/((3.4-1.7*forme)*ech)))*smoothstep(.05,.35,c.n)*(1.-chute)*(1.-.7*pose_),renfort=.3*smoothstep(.55,.0,abs(x))*smoothstep(-3.4,-2.,q.y)*step(q.y,B.y)*max(pose_*(1.-chute),.0);
  float vol=max(max(appel,renfort),(.45+.4*coeur)*smoothstep(-.55,.1,bord)),sol=max((.42+.4*ourle)*bouche,.22*smoothstep(-.7,0.,mord)*step(mord,0.));
  if(vol>.004)for(int k=0;k<5;k++){
    float j=float(k);vec2 n=volee(tourne(p,(k<3 ? 1. : -.7)*c.t*(2.1+.5*j)+j*1.7)+vec2(j*3.7,j*1.9),(.088+.014*j)*ech,c.t,vol,e);
    if(n.x<.01)continue;
    vec3 f=mix(noir,mix(mousse,gris*1.15,n.y*n.y),step(.5,n.y)*max(coeur,1.-brume));f=mix(f,olive,step(.94,n.y));
    pose(col,f,n.x,n.x>.4 ? max(devant,rang(.8,B.y)) : devant);
  }
  if(sol>.004)for(int k=0;k<6;k++){
    float j=float(k),va=j*1.0472+.5;vec2 n=volee(tourne(q,va)-vec2(.18*sin(c.t*2.+j),c.t*(.7+.16*mod(j*1.7,4.)))+vec2(j*5.3,j*2.9),(.09+.016*j)*ech,c.t,sol,e);
    if(n.x<.01)continue;
    pose(col,mix(mix(noir,gris*1.1,step(.62,n.y)*n.y),olive,step(.93,n.y)),n.x,n.x>.4 ? dehors : -.1);
  }
  // le choc : la boule éclate en couronne, puis tous se posent
  if(coup>0.){
    vec2 z=q-v;float ro=length(z),fuite=1.-carre(coup),a=atan(z.x,z.y),ray=.5+2.9*fuite+.6*(bruit(vec2(a*.6366,3.)).r-.5),couronne_=exp(-carre((ro-ray)/(.35+.5*fuite)))*(1.-chute);
    voilee(col,mousse,couronne_*.5*coup,1.);
    for(int k=0;k<2;k++){vec2 n=volee(tourne(z*(1.-.45*fuite),1.3*float(k))+vec2(7.*float(k),3.),.085+.02*float(k),c.t*1.6,1.2*couronne_*coup,e);if(n.x>.05)pose(col,mix(noir,olive,step(.6,n.y)),n.x*.95,1.);}
  }
  return col;
}`,qr=Hr+`
const vec3 nuit=vec3(.06,.05,.09),encre=vec3(.075,.028,.11),repli=vec3(.225,.09,.28),sale=vec3(.345,.155,.38),chair=vec3(.425,.2,.465),clair=vec3(.56,.32,.62),bile=vec3(.4,.38,.29),fumee=vec3(.34,.225,.42);
const vec2 couche=vec2(.36,1.);                                                  // la flaque s'étale surtout en largeur
float part,perdu,ech,sourd,pose_,rayon;vec2 but,flot,inv;                        // ce que masse() doit savoir de l'attaque ; flot, qu'elle remplit : en travers et le long de ses plis
// deux coulées n'en font qu'une ; k : sur quelle longueur elles se fondent
float colle(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
// une flaque de rayon R, couchée : des lobes ronds, inégaux, des golfes entre eux
float flaque(vec2 p,float R,vec2 h,float t){
  p*=vec2(.6,1.);float a=atan(p.x,p.y),l=length(p);
  return (R*(.8+smoothstep(.15,.7,l/max(R,.05))*(.17*sin(a*3.+h.x*6.3+.15*t)+.13*sin(a*5.+h.y*6.3)+.09*sin(a*8.-h.x*9.-.2*t)))-l)*1.1;
}
// l'axe du jet : un arc de cercle, qui part en pointe de la carte, passe au large des Pokémon et retombe sur l'adversaire
vec2 fil,large,pivot;float courbure,demi,trajet;
void vise_arc(){
  vec2 d0=vec2(but.x*.05,.2);float L=length(but-d0),fleche=1.85*ech;fil=(but-d0)/L;large=vec2(fil.y,-fil.x)*contourne(but);
  courbure=(L*L*.25+fleche*fleche)/(2.*fleche);pivot=d0+fil*L*.5-large*(courbure-fleche);demi=atan(L*.5,courbure-fleche);trajet=2.*courbure*demi;
}
vec2 surArc(float s,float x){float a=(s-.5)*2.*demi;return pivot+(courbure+x)*(large*cos(a)+fil*sin(a));}
// l'épaisseur de la matière en q, vue du Pokémon ; positive dedans : ce qui sourd de la carte, le jet et ses coulures, la flaque qui gagne le terrain adverse
float masse(vec2 q,float t){
  vec4 n=bruit(q*vec2(.11,.13)+vec2(.31+sens*.2,-t*.01)),fin=bruit(q*vec2(.27,.31)+(n.rg-.5)*.2);
  float grumeau=(n.r-.5)*.9+(fin.r-.5)*.35,m=flaque(q+vec2(0.,.1),sourd*ech,vec2(.3,.7),t)+grumeau*.5*min(1.,sourd);flot=vec2(q.y*1.15+(n.g-.5)*2.4,q.x*.5);
  if(part>.0){
    vec2 w=q-pivot;float L=trajet,va=smoothstep(0.,.84,part)*1.02,queue=1.12*smoothstep(.75,1.,inv.x)+.25*inv.y,s=atan(dot(w,fil),dot(w,large))/(2.*demi)+.5,z=clamp(s,min(queue,va),va),x=length(w)-courbure+.1*ech*sin(z*8.-t*3.)*z;
    float bosse=mix(bruit(vec2(z*L*.15-t*.09,.13)).r,bruit(vec2(z*L*.15-t*.07,.63)).r,mix(smoothstep(-.2,.2,x),.5,smoothstep(va-.2,va-.02,z)));   // la matière coule : ses renflements avancent
    float g=ech*(.07+.36*smoothstep(0.,.5,z)*(1.-.18*smoothstep(.7,1.,z)))*(.6+.8*smoothstep(.28,.72,bosse))*(1.+.35*smoothstep(va-.22,va,z)*step(va,1.))*smoothstep(1.12,.9,queue);
    float jet=g-length(vec2(x,(s-z)*L));
    for(int i=0;i<2;i++){float j=float(i),ou=fract(.42+.33*j+t*.16);jet=min(jet,length(vec2((x+.1-.2*j)*1.7,(s-ou)*L*.8))-.11*ech*smoothstep(.3,.5,ou)*smoothstep(.95,.75,ou)*smoothstep(ou,ou+.2,va));}   // l'air y ouvre des trous
    for(int i=0;i<5;i++){                                                        // des coulures à bout rond pendent de ses bords
      float j=float(i),ou=fract(.13+.21*j+t*.12),bras=mod(j,2.)*2.-1.,k=smoothstep(.1,.3,ou)*smoothstep(.96,.8,ou)*smoothstep(ou,ou+.12,va)*step(queue,ou);if(k<.05)continue;
      vec2 o=vec2(x,(s-ou)*L)*vec2(bras,1.),w=vec2(.86,-.51);float long_=(.55+.3*sin(j*2.4+t*1.3))*ech*k*(.6+.6*ou),a=clamp(dot(o,w),0.,long_);
      jet=colle(jet,(mix(.13,.07,smoothstep(0.,long_*.7,a))+.05*smoothstep(long_*.6,long_,a))*ech*k-length(o-w*a),.16);
    }
    flot=mix(flot,vec2(x*1.5+.9,s*L*.6-t*.5),smoothstep(-.12,.12,jet-m));
    m=colle(m,jet-3.*perdu,.24);
    if(pose_>0.){                                                                // elle s'écrase, puis s'étale d'un bord à l'autre, par lobes
      vec2 o=(q-but-vec2(0.,.35*inv.x))*couche;float f=flaque(o/vec2(.6,1.),rayon,vec2(.21,.64),t)+grumeau*(.5+.75*min(1.,rayon*.5));
      flot=mix(flot,vec2(q.y*1.15+(n.g-.5)*2.4,q.x*.5),smoothstep(-.2,.2,f-m));m=colle(m,f,.45);
      for(int i=0;i<6;i++){                                                      // et de petites flaques, à l'écart
        float j=float(i);vec2 h=hasard(vec2(j*2.9+1.,sens+51.)),b=vec2(((j-2.5)*1.9+1.3*(h.x-.5))*ech,-1.-1.5*h.y-.25*rayon)+but;m=max(m,((.05+.2*h.x*h.y)*ech*smoothstep(abs(b.x-but.x)*couche.x-.3,abs(b.x-but.x)*couche.x+.3,rayon)-length((q-b)*vec2(.42,1.)))*1.2);
      }
    }
  }
  return m-4.*perdu;
}
// la matière, comme peinte : une encre fine, un ton sale, des plis d'ombre qui suivent la coulée, un filet clair sur le bord que le jour touche. pente : positive de ce côté-là
void matiere(inout vec3 col,float d,float pente,float pli,float e,float devant){
  if(d<-.08)return;
  float large_=smoothstep(.03,.16,pente),creux_=smoothstep(.02,.13,-pente);
  vec3 f=mix(chair,sale,smoothstep(.36,.52,pli));
  f=mix(f,repli,franc(pli-.58,.02)*(.85-.5*large_));f=mix(f,repli,creux_*smoothstep(.75,.1,d)*.8);
  f=mix(f,chair*1.06,large_*smoothstep(.6,.2,d)*.8);
  f=mix(f,clair,franc(d-.05,e)*franc(.095+.06*large_-d,e)*smoothstep(-.02,.1,pente)*.95);
  pose(col,encre,franc(d+.03,e),devant);pose(col,f,franc(d-.012,e),devant);
}
// une goutte épaisse, la pointe en arrière ; p : depuis sa tête, y vers l'avant
float goutte(vec2 p,float R){float s=clamp(-p.y/(R*2.6),0.,1.);return R*(p.y<0. ? (1.-s)*(1.+.35*s) : 1.)-length(vec2(p.x,p.y<0. ? min(p.y+R*2.6*s,0.) : p.y));}
// une cloque terne qui enfle au ras de la flaque, puis crève. p : à l'écran
void cloque(inout vec3 col,vec2 p,float R,float vie,float e,float devant){
  if(dot(p,p)>R*R*5.)return;
  float ouvre=smoothstep(0.,.55,vie),creve=smoothstep(.86,1.,vie),r=R*(.25+.75*ouvre),l=length(p),pied=length((p-vec2(0.,.45*r))*vec2(.78,1.7));
  pose(col,encre,franc(r*.98-pied,e)*(1.-creve),devant);pose(col,sale,franc(r*.9-pied,e)*(1.-creve),devant);
  if(creve<=0.){
    pose(col,encre,franc(r+.02-l,e),devant);
    // une membrane : claire et trouble en haut, elle laisse voir la matière sombre en bas
    float haut=smoothstep(.55,-.75,p.y/r),creux_=franc(length((p-vec2(.03,.34)*r)*vec2(1.,1.5))-.62*r,e);
    vec3 f=mix(mix(repli,sale,.6),mix(chair,bile,.55),haut);f=mix(repli*.85,f,.35+.65*creux_);f=mix(f,mix(clair,bile,.5),franc(l-.88*r,e)*.7);
    f=mix(f,mix(clair,bile,.4)*1.2,franc(.15*r-length((tourne(p-vec2(-.4,-.45)*r,.7))*vec2(1.,2.1)),e)*.85);
    pose(col,f,franc(r-l,e)*.93,devant);
  }else pose(col,mix(sale,bile,.4),franc(.07*r*(1.-creve)+.01-abs(l-r*(1.+.35*creve)),e)*(1.-creve),devant);
}
// la fumée qui sort d'une cloque : elle serpente vers le haut de l'écran et s'élargit. p : depuis la cloque, y vers le haut ; pied : sa largeur à la sortie ; monte : jusqu'où elle est montée
void fumerolle(inout vec3 col,vec2 p,float H,float pied,float monte,float t,float graine,vec3 bas,vec3 haut,float a,float devant){
  float y=p.y/H;if(a<.02||y<0.||y>monte||abs(p.x)>2.4)return;
  vec4 n=bruit(vec2(p.x*.16+graine,p.y*.13-t*.12));
  float x=p.x-(.3*smoothstep(0.,.3,y)+.32*y)*sin(p.y*1.9-t*1.9+graine*20.)-(n.r-.5)*1.3*y,base=max(1.-p.y/(pied*.7),0.),g=(pied*.85+.75*y)*mix(1.,.6+.9*n.g,smoothstep(0.,.2,y))*sqrt(1.-base*base),d=g-abs(x),vu=(1.-smoothstep(monte*.55,monte,y))*a,flou_=.02+.07*y;vec3 teinte=mix(bas,haut,smoothstep(.1,.75,y+.5*(n.b-.5)));
  pose(col,teinte*.8,smoothstep(-flou_,flou_,d)*vu,devant);pose(col,teinte*1.45,smoothstep(-flou_,flou_,g*.5-abs(x+.3*g))*vu*.75,devant);
}
// la couronne de l'impact : des doigts épais, à bout rond, qui s'élancent et retombent
float couronne(vec2 q,float fuite,float gros){
  float x=.4*gros-length(q);
  for(int i=0;i<11;i++){
    float j=float(i);vec2 h=hasard(vec2(j*2.1+4.,sens+2.)),p=tourne(q,(j+.7*h.x)*.5712);float L=(.95+1.25*h.y)*sqrt(fuite)*gros,R=(.15+.13*h.x)*gros;if(R<.04)continue;
    float s=clamp(p.y/max(L,.01),0.,1.);p.x-=(h.x-.5)*1.5*s*s;
    x=colle(x,max(R*.68-length(p-vec2(0.,L)),mix(.42*gros,.56*R,smoothstep(0.,1.,s))-length(vec2(p.x,p.y-s*L))),.16);
  }
  return x;
}
vec3 element(Champ c){
  c.q=droit();but=vise();
  vec2 moi=sens>0. ? cartes.xy : cartes.zw,jourd=lumiere*sens;
  float e=pas(),gagne=max(c.gagne,0.),coup=heurt>0.&&heurt<1. ? 1.-heurt : 0.,ici=ligne(gagne);
  ech=clamp(flanc/5.5,.6,1.);vise_arc();inv=invasion(gagne);perdu=smoothstep(.1,.95,max(-c.gagne,0.));part=assaut(c.n);pose_=smoothstep(.82,1.,part);
  sourd=.8*smoothstep(.05,.8,c.n)*(1.-.55*inv.x-.45*inv.y);rayon=(1.05*pose_+2.35*(.82*inv.x+.18*inv.y))*mix(.8,1.,ech);
  chez=c.f;bout=ici;relief=-.3;voile=0.;
  vec3 col=nuit;
  pose(col,nuit,.94*tenue(c,gagne,max(-c.gagne,0.)),-.3);
  // la matière : un seul corps, éclairé d'un seul côté
  float dj=masse(c.q+jourd*.13,c.t),d=masse(c.q,c.t);
  vec4 p1=bruit(vec2(flot.x*.3,flot.y*.13-c.t*.04)+vec2(.17,.4));
  float devant=mix(-.1,rang(.66+.24*max(smoothstep(-.3,.5,c.q.y-ici+.8),smoothstep(.95,.5,abs(length(c.q-pivot)-courbure)/ech)*smoothstep(-.6*courbure,0.,dot(c.q-pivot,large))),ici),smoothstep(0.,.1,part));
  matiere(col,d,d-dj,.62*p1.r+.38*p1.g+.16*(p1.b-.5),e,devant);
  // des gouttes se détachent du jet
  float vole=smoothstep(.05,.3,part)*(1.-smoothstep(.55,.95,inv.x))*(1.-perdu);
  if(vole>.02&&d<0.)for(int i=0;i<12;i++){
    float j=float(i);vec2 g=hasard(vec2(j*2.7+1.,sens+8.));float s=fract(g.x+c.t*(.5+.3*g.y))*min(1.,part*1.15);
    vec2 p=surArc(s,(mod(j,2.)*2.-1.)*(.5+.75*g.y)*ech*smoothstep(0.,.5,s)),u=surArc(s+.05,0.)-surArc(s,0.);float R=(.05+.09*g.y)*ech*vole*smoothstep(0.,.2,s);vec2 z=tourne(c.q-p,-atan(u.x,u.y)-.5*(g.x-.5));if(dot(z,z)>1.)continue;
    float x=goutte(z,R);matiere(col,x,x-goutte(tourne(c.q+jourd*.06-p,-atan(u.x,u.y)-.5*(g.x-.5)),R)+.03,.4,e,rang(.92,p.y));
  }
  // l'impact : la matière gicle autour de l'adversaire
  if(coup>.12){
    vec2 q=(c.q-but)*sens;float fuite=1.-carre(coup),gros=1.35*ech*smoothstep(.34,.72,coup);
    if(dot(q,q)<16.){float x=couronne(q,fuite,gros);matiere(col,x,x-couronne(q+lumiere*.09,fuite,gros),.2+.5*bruit(q*.23).r,e,.98);}
  }
  // sur la flaque, des cloques enflent puis crèvent ; à la carte, une seule, avant le départ
  // et de chacune sort une fumée épaisse : un filet tant qu'elle enfle, une colonne quand elle a crevé
  for(int tour=0;tour<2;tour++)for(int i=0;i<12;i++){
    float j=float(i),cycle=c.t*(.4+.16*hasard(vec2(j,5.)).x)+hasard(vec2(j,6.)).y,vie=fract(cycle);vec2 h=hasard(vec2(j*1.3+floor(cycle)*7.,sens+11.));
    vec2 q=i==0 ? vec2(-.75*ech,-.25) : but+vec2((mod(j*4.,11.)-5.)*.92*ech+.6*(h.x-.5),(h.y-.5)*2.2-(sens<0. ? .95 : -.25)),p=vDalle-moi-q*sens;if(p.y>1.||p.y<-5.||abs(p.x)>2.4)continue;
    float place=i==0 ? smoothstep(.5,.9,c.n)*(1.-pose_)*(1.-perdu) : smoothstep(.1,.7,rayon*.82-length((q-but)*couche))*(1.-perdu),R=(.26+.4*hasard(vec2(j,h.x)).x)*ech*place;if(R<.06)continue;
    if(tour==0){if(vie<.62)cloque(col,p,R,vie/.62,e,rang(i==0 ? .3 : .93,q.y));}
    else{bool pair_=mod(j,2.)<.5;fumerolle(col,vec2(p.x,-p.y-R*.3),2.8+1.6*h.y,R*mix(.4,1.,smoothstep(.5,.66,vie)),smoothstep(.1,.85,vie),c.t+j,h.x,pair_ ? bile*1.25 : fumee*1.25,pair_ ? fumee*1.3 : bile*1.15,smoothstep(.15,.35,vie)*mix(.7,.92,smoothstep(.5,.66,vie))*(1.-smoothstep(.82,1.,vie))*place,rang(i==0 ? .4 : .95,q.y));}
  }
  return col;
}`,Jr=Hr+`
// l'heure de l'attaque, comptée en charges (225 ms en vitesse normale) : 0 quand le Pokémon s'élance, 1 au choc. Le vainqueur mène ensuite jusqu'à 4,9, puis s'installe jusqu'à 8,4 ;
// un vaincu, ou les deux d'un double KO, s'arrêtent à 3,7. Sans mouvement (réglage réduit), l'image se fige à l'heure fixe
float heure(Champ c,vec2 inv,float fixe){
  if(heurt>0.)return 1.+max(2.67*heurt,3.94*inv.x)+3.5*inv.y;
  float p=assaut(c.n);
  return p>.999 ? fixe : pow(p/.82,.6667);
}
// où centrer une grande forme de demi-largeur R visant x : au plus près de l'adversaire, sans sortir de l'écran (en portrait, il se tient souvent contre un bord)
float cadre(float x,float R){float o=sens>0. ? cartes.x : cartes.z,m=max(flanc-R,0.);return (clamp(o+x*sens,-m,m)-o)*sens;}
// un éclat de choc autour de o = 0 : un cœur plein (de 0 à 1), n pointes inégales jusqu'au rayon R ; la distance à son bord, positive dedans
float gerbe(vec2 o,float n,float R,float coeur,float graine){
  float k=atan(o.x,o.y)/6.2832*n+n,h=3.1416/n,a=abs(fract(k)-.5)*2.*h;
  vec2 p=length(o)*vec2(sin(a),cos(a)),T=vec2(0.,R*(coeur+(1.-coeur)*(.25+.75*hasard(vec2(mod(floor(k),n),graine)).x))),d=normalize(R*coeur*vec2(sin(h),cos(h))-T);
  return dot(T-p,vec2(-d.y,d.x));
}
`,Yr=[[.42,`M58 186L56 154L37 138L18 117L12 93L15 46L23 33L39 26L62 25L72 30L79 21L94 16L113 17L120 24L128 19L145 19L157 25L161 31L172 29L186 34L193 44L194 80L189 107L173 133L152 152L150 186Z`],[.2,`M123 93L194 80L189 107L173 133L152 152L150 186L112 186L119 155L138 131L129 110Z`],[.3,`M100 110L129 110L138 131L119 155L112 186L92 186L94 154Z`],[.55,`M60 186L58 154L50 142L69 133L83 154L81 186Z`],[.5,`M19 47L26 34L41 29L60 28L69 34L70 80L17 85Z`],[.24,`M55 29L69 34L70 82L53 82L58 55Z`],[.74,`M22 47L27 36L41 30L51 30L47 50L22 54Z`],[1,`M27 39L32 34L45 32L43 38Z`],[.62,`M19 59L45 56L43 77L17 80Z`],[.5,`M77 31L83 23L95 19L111 19L118 27L119 80L76 80Z`],[.24,`M106 19L118 27L119 82L101 82L106 52Z`],[.76,`M79 33L84 25L95 21L103 21L99 46L79 50Z`],[1,`M84 29L88 24L99 23L97 29Z`],[.62,`M78 55L98 52L95 77L77 79Z`],[.47,`M124 31L129 23L145 21L155 27L158 85L124 88Z`],[.22,`M143 21L155 27L158 86L141 88L146 54Z`],[.72,`M127 33L131 25L142 24L139 47L127 50Z`],[1,`M131 29L134 26L141 25L139 31Z`],[.56,`M127 56L139 54L137 83L125 85Z`],[.42,`M164 36L172 32L184 36L189 44L189 80L164 85Z`],[.19,`M178 34L189 44L189 82L176 84L181 58Z`],[.66,`M165 38L172 34L178 36L176 55L165 57Z`],[.95,`M167 40L172 36L176 38L175 42Z`],[.5,`M165 63L175 62L174 82L165 83Z`],[0,`M18 55L49 50L68 54L49 53Z`],[0,`M76 52L100 47L118 51L100 50Z`],[0,`M124 53L141 49L156 54L141 52Z`],[0,`M164 60L176 57L189 61L176 60Z`],[0,`M71 28L77 31L75 83L70 83L69 46Z`],[0,`M119 22L124 29L124 90L119 88L118 46Z`],[0,`M157 24L164 35L164 86L159 88L157 46Z`],[0,`M119 85L142 91L159 85L181 86L194 79L192 87L176 92L160 90L142 97L123 93Z`],[0,`M9 96L26 79L53 73L100 70L123 72L133 80L130 94L115 102L83 104L66 112L60 128L48 144L33 136L16 117Z`],[.55,`M15 98L30 82L55 75L100 73L121 75L128 81L124 91L112 98L81 100L62 109L55 125L47 138L36 133L20 115Z`],[.8,`M20 98L32 84L57 78L100 75L118 77L108 82L60 86L39 94L28 107Z`],[.26,`M128 81L124 91L112 98L81 100L62 109L55 125L47 138L41 135L47 115L60 101L83 94L108 92Z`],[1,`M103 77L117 77L122 81L119 86L104 85L100 80Z`],[0,`M68 77L75 85L72 95L69 86Z`],[0,`M98 75L101 80L104 86L118 87L103 89L98 81Z`],[0,`M64 112L89 117L108 131L87 122Z`],[0,`M83 186L88 161L81 147L93 161L89 186Z`],[0,`M149 102L163 110L180 110L163 114Z`],[0,`M57 155L79 150L112 155L151 153L112 160L79 155Z`]];function Xr(){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=660,e.height=600,t.setTransform(3,0,0,3,30,15),t.lineJoin=`round`,t.lineWidth=7,t.strokeStyle=`#f00`,t.stroke(new Path2D(Yr[0][1]));for(let[e,n]of Yr)t.fillStyle=`rgb(255,${Math.round(e*255)},0)`,t.fill(new Path2D(n));return new s(e)}var Zr=Jr+`
uniform sampler2D poings;
const vec3 terre=vec3(.085,.04,.05),encre=vec3(.15,.03,.015),sang=vec3(.4,.075,.012),braise=vec3(.56,.11,.015),orange=vec3(.92,.34,.04),ambre=vec3(1.,.59,.13),jour=vec3(1.,.86,.5);
// le poing, dessiné (poing()), la chaleur courant sur ses aplats ; le poignet se perd dans les flammes. p : depuis son centre, en demi-largeurs ; e : un pixel, à son échelle
void poing(inout vec3 col,vec2 p,float a,float graine,float t,float e,float devant){
  if(a<.02||abs(p.x)>1.08||p.y>.73||p.y<-1.15)return;
  vec2 u=vec2(.5+p.x/2.2,.625+p.y*.5),d=textureLod(poings,u,log2(max(e*300.,1.))).rg;
  float feu=bruit(vec2(p.x*.16+graine,p.y*.07-t*.35)).b-.5,aura=textureLod(poings,u-vec2(0.,.015),5.).r+feu*.35;   // une gaine de feu suit son contour
  voilee(col,mix(orange,ambre,smoothstep(.2,.24,aura)),smoothstep(.1,.13,aura)*a*smoothstep(-.8,-.3,p.y),devant);if(d.r<.004)return;
  float h=d.g/max(d.r,.01);h+=feu*.3*smoothstep(.1,.2,h);
  vec3 f=mix(mix(mix(mix(encre,sang,smoothstep(0.,.2,h)),vec3(.8,.25,.03),smoothstep(.2,.42,h)),vec3(.97,.42,.06),smoothstep(.42,.62,h)),mix(ambre,jour,smoothstep(.8,1.,h)),smoothstep(.62,.8,h));
  pose(col,f,d.r*a*smoothstep(-1.1,-.65,p.y+.7*feu),devant);
}
// une langue de feu, de sa tête (y = 0) à sa queue effilochée (y = -L). g : sa demi-largeur ; tete : ronde (1,2) ou effilée (0,2)
void langue(inout vec3 col,vec2 p,float L,float g,float tete,float a,float graine,float t,float e,float devant){
  float s=-p.y/L;if(a<.02||s<0.||s>1.||abs(p.x)>g*1.6)return;
  float k=max(g,.1);vec4 b=bruit(vec2(p.x*.42/k+graine,p.y*.05/k+t*.9)),n=bruit(vec2(p.x*1.1/k+graine*3.,p.y*.045/k+t*1.1));
  float w=g*(1.05-.5*s)*sqrt(min(1.,-p.y/g*tete))+(b.r-.5)*g*.9*s,x=abs(p.x+(b.g-.5)*g*s)/max(w,.01),h=1.-s-.75*smoothstep(.35,.75,n.b+.35*s)*(.35+x)-.55*x*x;
  voilee(col,mix(braise,orange,smoothstep(.0,.4,h)),smoothstep(-.12,.12,h)*smoothstep(1.2,.8,x)*.85*a,devant);
  voilee(col,ambre,smoothstep(.3,.42,h)*a*.9,devant);
  voilee(col,jour,smoothstep(.62,.72,h)*a*.8,devant);
}
// un coup : le poing de demi-taille R, en o, lancé vers cap, et ce qui brûle derrière lui
void coup_(inout vec3 col,vec2 q,vec2 o,vec2 cap,float R,float L,float a,float graine,float t,float e,float devant){
  vec2 p=tourne(q-o,atan(cap.x,cap.y));if(a<.02||abs(p.x)>1.8*R||p.y>1.2*R||p.y<-L)return;
  langue(col,p-vec2(0.,.62*R),L,R*1.1,2.6,a,graine,t,e,devant);poing(col,p*vec2(fract(graine*7.)>.5 ? 1. : -1.,1.)/R,a,graine,t,e/R,devant);   // main droite ou main gauche
}
// là où il touche : un éclat bref, inégal, jeté vers l'avant (cap)
void touche(inout vec3 col,vec2 o,vec2 cap,float u,float R,float graine,float e,float devant){
  float l=length(o);if(u<=0.||u>=1.||l>2.4*R)return;
  float k=1.-u,d=gerbe(o,13.,R*(1.1+.8*sqrt(u))*(.8+.35*dot(o,cap)/max(l,.01)),.34,graine)-R*.6*u*u;
  pose(col,orange,franc(d,e)*min(1.,2.*k),devant);pose(col,ambre,franc(d-.13*R,e)*min(1.,2.*k),devant);pose(col,jour,franc(d-.3*R,e)*min(1.,1.6*k),devant);
}
vec3 element(Champ c){
  c.q=droit();
  vec2 v=vise(),inv;
  float e=pas(),ech=clamp(flanc/5.5,.6,1.),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),reste=1.-smoothstep(.05,.6,perdu),ici=ligne(gagne);
  inv=invasion(gagne);chez=c.f;bout=ici;relief=-.3;voile=0.;
  float H=heure(c,inv,2.05),nul=step(.999,heurt)*step(abs(c.gagne),.001),milieu=v.y*.5;
  vec3 col=terre;
  pose(col,terre,max(.94*tenue(c,gagne,perdu),.8*smoothstep(milieu-1.2,milieu+.6,c.q.y)*smoothstep(.1,.7,inv.x)*reste),-.3);
  // la préparation : des langues de feu s'amassent autour de lui et tirent vers l'adversaire
  float arme=smoothstep(.1,.8,c.n)*(1.-smoothstep(.9,2.2,H))*reste;
  if(arme>.02)for(int i=0;i<7;i++){
    float j=float(i);vec2 h=hasard(vec2(j*2.7+1.,sens+5.));
    float u=fract(h.x*5.+c.t*(1.1+.6*h.y)),cote=(j-3.)*.7*ech;
    vec2 p=tourne(c.q-vec2(cote*(1.25-.4*u),-1.1+1.9*u),cote*-.2);
    langue(col,p,(1.5+1.1*h.y)*ech,(.17+.13*h.x)*ech,.25,arme*sin(3.1416*u),h.x*7.,c.t,e,rang(.45,0.));
  }
  // tout le terrain part avec le poing final : des flammes d'un bord à l'autre, couchées vers l'adversaire, plus denses dans son axe
  float geant=clamp((H-2.6)/1.1,0.,1.)*step(.001,gagne),R=2.6*ech,feu=smoothstep(.2,.9,geant)*(1.-.2*inv.y);
  if(feu>.02){
    float large=c.q.x/(1.+.05*max(c.q.y+1.,0.)),axe=exp(-carre((c.q.x-v.x*.7)/(3.6*ech))),y=c.q.y-mix(-1.5,v.y+3.5,geant);
    float h=.4*bruit(vec2(large*.15,c.q.y*.024-c.t*.23)).b+.35*bruit(vec2(large*.38+.3,c.q.y*.032-c.t*.36)).b+.25*bruit(vec2(large*.9+.6,c.q.y*.045-c.t*.5)).b;
    float dense=(.17+.12*axe)*feu*smoothstep(1.5,-.5,y)*smoothstep(-2.6,-.4,c.q.y)-.12,s=h+dense-.5,ou=rang(.45,milieu);
    voilee(col,braise,smoothstep(0.,.02,s)*.92,ou);voilee(col,orange,smoothstep(.055,.07,s)*.95,ou);voilee(col,ambre,smoothstep(.12,.135,s)*.9,ou);
  }
  // tout le terrain file avec eux : des traits de feu, droit vers l'adversaire
  float file=smoothstep(.1,1.2,H)*(1.-smoothstep(.3,.9,geant))*reste;
  if(file>.02){
    float n=.6*bruit(vec2(c.q.x*.31+.2,c.q.y*.035-c.t*.55)).b+.4*bruit(vec2(c.q.x*.75+.6,c.q.y*.06-c.t*.9)).b-.6+.05*file-.3*smoothstep(ici-1.4,ici+1.1,c.q.y),ou=file;
    voilee(col,sang,smoothstep(0.,.02,n)*ou*.9,rang(.42,c.q.y));voilee(col,braise,smoothstep(.05,.07,n)*ou,rang(.43,c.q.y));voilee(col,orange,smoothstep(.1,.12,n)*ou,rang(.44,c.q.y));
  }
  // la volée : un poing part, puis deux, puis dix ; l'écart entre deux coups ne cesse de se réduire, et ils grossissent. Tous montent droit et se resserrent sur la carte adverse
  float mene=1.-smoothstep(3.2,3.7,H)*step(.001,gagne);
  if(H>.0&&mene*reste>.02)for(int i=0;i<40;i++){
    float j=float(i),part=2.75*pow(j/40.,.6)-.1,k=(H-part)/.62;vec2 h=hasard(vec2(j*3.1+1.,sens+9.));
    if(nul>.5){float n=c.t*1.5+j*.094;k=fract(n)*2.8;h=hasard(vec2(j*3.1+floor(n),sens+9.));}   // un double KO : les coups se rendent sans fin
    if(k<0.||k>1.75)continue;
    float vol=min(k,1.),grand=j/40.,R=(.42+.36*grand+.2*h.y)*ech*(.55+.45*vol);
    float couloir=(fract(j*.618+.31)-.5)*ech;
    vec2 but=vec2(v.x+couloir*3.1,mix(v.y+mix(-.9,.9,h.y),milieu+.3*h.x,nul)),dep=vec2(v.x*.6+couloir*7.2,-2.3),o=mix(dep,but,vol*(.55+.45*vol)),cap=normalize(but-dep);
    float a=smoothstep(0.,.12,k)*(1.-smoothstep(1.,1.3,k))*mene*reste;
    coup_(col,c.q,o,cap,R,(1.5+2.6*vol)*R*2.,a,h.x*9.,c.t,e,rang(.55+.4*grand+.01*j,o.y));
    touche(col,c.q-but-cap*R*.7,cap,(k-1.)/.6,R*(.9+.8*step(.5,h.x)),h.y*9.,e,rang(.97,but.y));
  }
  // le poing final : il se forme derrière la volée, traverse le terrain et s'abat sur l'adversaire
  if(geant>0.){
    float pose_=geant*geant,frappe_=(H-3.7)/1.4,tremble=exp(-2.6*max(H-3.7,0.))*step(3.7,H);
    vec2 cap=normalize(v*vec2(.4,1.)),fin=vec2(cadre(v.x,R*1.02),v.y+.25)-cap*R*.4,o=mix(fin-cap*5.4,fin,pose_)+cap*.35*smoothstep(3.7,4.9,H)+.09*tremble*vec2(sin(temps*71.),cos(temps*83.));
    float a=smoothstep(0.,.2,geant)*(1.-.4*inv.y);
    if(frappe_>0.&&frappe_<1.){
      vec2 s=c.q-o-cap*R*.6;float k=min(1.,2.*(1.-frappe_)),d=gerbe(s,19.,R*(2.1+1.1*sqrt(frappe_)),.42,3.)-R*1.15*frappe_*frappe_;
      pose(col,orange,franc(d,e)*k,rang(.96,o.y));pose(col,ambre,franc(d-.3,e)*k,rang(.96,o.y));pose(col,jour,franc(d-.8,e)*k,rang(.96,o.y));
    }
    // une gangue de feu l'enveloppe, que sa course couche vers l'arrière
    vec2 p=tourne(c.q-o,atan(cap.x,cap.y))/(R*(.6+.4*pose_));float n=.55*bruit(vec2(p.x*.34+.4,p.y*.085-c.t*.5)).b+.45*bruit(vec2(p.x*.95+.1,p.y*.11-c.t*.7)).b,g=1.12-length(p*vec2(.88,p.y>0. ? .97 : .3))+(n-.5)*(.7+.9*max(-p.y,0.));
    voilee(col,braise,smoothstep(0.,.015,g)*a*.95,rang(1.,o.y));voilee(col,orange,smoothstep(.07,.085,g)*a,rang(1.,o.y));voilee(col,mix(ambre,jour,.25),smoothstep(.19,.205,g)*a*.95,rang(1.,o.y));voilee(col,orange,smoothstep(.4,.42,g)*a,rang(1.,o.y));
    coup_(col,c.q,o,cap,R*(.6+.4*pose_),5.*ech,a,2.7,c.t,e,rang(1.,o.y));
  }
  // le choc des deux Pokémon
  if(heurt>0.&&heurt<1.)touche(col,c.q-v*.5,normalize(v),heurt*1.5,1.7*ech,5.,e,1.);
  return col;
}`;function Qr(e,t,n){let r=Math.max(0,(e?-1:1)*n.victoire);return{heure:n.heurt>0?1+Math.max(2.67*n.heurt,3.94*(1-Math.sqrt(1-r))):(jr(e,n)/.82)**.6667,repliques:n.heurt>.999&&!n.victoire?Math.floor(_r(t,e,n)*2.8):-1}}var $r=(e,t)=>(e?-1:1)*t.victoire>.001&&Qr(e,0,t).heure>3.15,ei=(e,t)=>Math.floor(3.2*(1-Math.sqrt(1-Math.max(0,(e?-1:1)*t.victoire)))),ti=Jr+`
const vec3 noir=vec3(.012,.014,.018),plomb=vec3(.045,.05,.06),fer=vec3(.2,.215,.24),acier=vec3(.47,.49,.53),poli=vec3(.74,.76,.79),blanc=vec3(1.,.995,.98);
// l'arc d'une coupe, de A à B, cintré de bombe. x : la place le long de l'arc, de 0 à 1 ; y : l'écart à l'arc, positif du côté bombé
vec2 arc(vec2 q,vec2 A,vec2 B,float bombe){vec2 d=B-A,w=q-A;float L=length(d);d/=L;float s=dot(w,d)/L;return vec2(s,(dot(w,vec2(-d.y,d.x))-bombe*4.*s*(1.-s))*(bombe<0. ? -1. : 1.));}
// une coupe de katana : la lame file d'un bout à l'autre pendant u, de 0 à 1, puis laisse une entaille (reste, de 1 à 0). g : sa demi-largeur, au plus large.
// Un croissant de métal poli, effilé aux deux bouts : dos sombre, flanc gris, tranchant blanc, séparés net, et un reflet qui le parcourt. Ni brosse ni souffle
void coupe_(inout vec3 col,vec2 q,vec2 A,vec2 B,float bombe,float g,float u,float reste,float graine,float e,float devant){
  if(u<=0.)return;
  vec2 a=arc(q,A,B,bombe);float s=a.x,x=a.y;if(s<0.||s>1.||x>g*.6+.1||x<-g*2.-.1)return;
  float tete=1.-carre(1.-min(u/.5,1.)),queue=smoothstep(.5,1.,u),bouts=smoothstep(0.,.3,min(s,1.-s));
  // l'entaille : un trait noir, une lèvre qui accroche la lumière ; un reflet y passe encore
  if(reste>.01&&s<tete){
    float fente=(.02+.075*g)*bouts,lueur=smoothstep(.12,0.,abs(fract(s*.7-temps*.33+graine)-.5)),k=franc(reste*1.05-abs(s-.5)*2.*(1.-reste),.05)*min(1.,reste*2.);
    voilee(col,mix(acier,blanc,lueur),franc(max(.02,.7*e)+fente-abs(x-.02),e)*k*(.55+.45*lueur),devant-.12);pose(col,noir,franc(fente-abs(x),e)*k,devant-.12);
  }
  if(u>=1.)return;
  float k=(s-queue)/max(tete-queue,.001);if(k<0.||k>1.)return;                    // sa place dans la lame, de l'arrière à la pointe
  float large=g*pow(sin(3.1416*pow(k,1.5)),.75)+.001,y=(x+.8*large)/large,bord=large*(1.-abs(y)),f_=e/large;if(bord<-.05)return;
  float file=fract(s*1.2-u*1.7+graine),glace=smoothstep(.0,.03,file)*(1.-smoothstep(.1,.13,file));
  vec3 f=mix(plomb,fer,franc(y+.72,f_));f=mix(f,mix(fer,acier,smoothstep(-.45,.2,y)),franc(y+.45,f_));
  f=mix(f,poli,glace*franc(y+.45,f_)*.8);f=mix(f,plomb,franc(.045-abs(y-.2),f_));f=mix(f,blanc,franc(y-.24,f_));
  pose(col,mix(noir,f,franc(bord,e)),franc(bord+.025,e),devant);
}
// un éclat de lumière sur le tranchant : quatre branches très fines
float scintille(vec2 p,float R){vec2 a=abs(p)/R+1e-4;return (1.-pow(a.x,.42)-pow(a.y,.42))*R*.4;}
vec3 element(Champ c){
  c.q=droit();
  vec2 v=vise(),inv;
  float e=pas(),ech=clamp(flanc/5.5,.6,1.),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),reste=1.-smoothstep(.05,.6,perdu),ici=ligne(gagne);
  inv=invasion(gagne);chez=c.f;bout=ici;relief=-.3;voile=0.;
  float H=heure(c,inv,2.3),nul=step(.999,heurt)*step(abs(c.gagne),.001),milieu=v.y*.5;
  vec3 col=plomb;
  // le sol : de l'acier sombre, brossé en travers, où passe une lueur
  float brosse=bruit(vec2(c.q.x*.02,c.q.y*.55)).b,lueur=exp(-carre((c.q.x+c.q.y*.6-mod(c.t*3.2,26.)+13.)/1.1));
  vec3 metal=mix(plomb*.75,plomb*1.25,smoothstep(.35,.65,brosse))+fer*.3*lueur;
  // l'écran adverse, une fois tranché : les plaques que séparent les trois dernières coupes ne renvoient plus la même lumière
  vec2 but=v+vec2(0.,.45),G=vec2(-5.6*ech+.3*v.x,-1.9),D=vec2(5.6*ech+.3*v.x,-1.9),G2=but+normalize(but-G)*3.4*ech,D2=but+normalize(but-D)*3.4*ech,T=vec2(-6.4*ech,but.y-.55),T2=vec2(6.4*ech,but.y+.35);
  float tranche=smoothstep(3.75,4.1,H)*step(.001,gagne);
  if(tranche>0.){
    vec2 z=hasard(vec2(step(0.,arc(c.q,G,G2,-.7*ech).y)+2.*step(0.,arc(c.q,D,D2,.7*ech).y)+4.*step(0.,arc(c.q,T,T2,.12).y),3.7)),p=tourne(c.q-but,(z.x-.5)*2.4);
    float poil=bruit(vec2(p.x*.018,p.y*.5+z.y)).b,bande=.5+.5*sin(p.y*.8+z.y*6.3+c.t*.35);
    metal=mix(metal,mix(plomb*1.1,acier*.85,smoothstep(.25,.95,bande)*(.55+.45*z.x)+.35*(poil-.5)),tranche*smoothstep(milieu-1.6,milieu+1.,c.q.y));
  }
  pose(col,metal,max(.94*tenue(c,gagne,perdu),.86*smoothstep(milieu-1.2,milieu+.6,c.q.y)*smoothstep(.1,.7,inv.x)*reste),-.3);
  // l'amorçage : une lame se tire devant lui, une lueur court sur son fil
  float tire=smoothstep(.25,.9,c.n)*(1.-smoothstep(.15,.6,H))*reste;
  if(tire>.02){
    vec2 A=vec2(-2.6,-.75)*ech,B=vec2(2.7,.35)*ech,d=normalize(B-A);float L=length(B-A),s=dot(c.q-A,d)/L,x=dot(c.q-A,vec2(-d.y,d.x))-.3*ech*4.*s*(1.-s),ou=fract(c.t*.55);
    float w=.055*ech*smoothstep(0.,.25,s)*smoothstep(1.,.9,s)*step(s,smoothstep(.3,1.,c.n));
    pose(col,mix(acier,blanc,franc(x-w*.1,e)),franc(w-abs(x),e)*tire,rang(.5,0.));
    vec2 o=A+d*L*ou+vec2(-d.y,d.x)*.3*ech*4.*ou*(1.-ou);
    pose(col,blanc,franc(scintille(c.q-o,.75*ech*sin(3.1416*ou)),e)*tire,rang(.6,0.));
  }
  // l'enchaînement : trois coupes parallèles pendant la charge, puis des coupes qui se croisent, de plus en plus longues ; chacune laisse son entaille
  if(H>.0&&reste>.02)for(int i=0;i<14;i++){
    float j=float(i),croise=step(2.5,j),part=j<2.5 ? .04+.27*j : .95+.235*(j-3.),dure=.62,k=(H-part)/dure;vec2 h=hasard(vec2(j*2.9+2.,sens+7.));
    if(nul>.5){float n=c.t*.8+j*.0714*2.;k=fract(n)*2.6;h=hasard(vec2(j*2.9+floor(n),sens+7.));croise=1.;}       // un double KO : les lames se répondent sans fin
    if(k<=0.)continue;
    float vers=mod(j,2.)<.5 ? 1. : -1.,an=croise>.5 ? vers*(.42+.5*h.x) : .5+.1*(j-1.),demi=(croise>.5 ? 3.3+1.7*h.y : 2.4+.75*j)*ech;
    vec2 o=croise>.5 ? vec2((fract(j*.618+.2)-.5)*7.2*ech+.4*v.x,mix(v.y+mix(-.8,1.1,h.y),milieu,nul)) : vec2((j-1.)*.55*ech+.25*v.x,.75+j*.85),d=vec2(cos(an),sin(an))*(vers>0.||croise<.5 ? 1. : -1.);
    float apres=(H-part-dure)/(croise>.5 ? 5.2 : 1.3);
    coupe_(col,c.q,o-d*demi,o+d*demi,(croise>.5 ? .3 : .55)*ech*vers,(croise>.5 ? .3+.14*h.x : .22+.05*j)*ech,k,clamp(1.-apres,0.,1.)*reste*(nul>.5 ? clamp(2.6-k,0.,1.) : 1.),h.x,e,rang(.6+.02*j,o.y));
  }
  // la coupe finale : deux lames immenses convergent sur l'adversaire
  float fin=(H-3.15)/1.5*step(.001,gagne);
  if(fin>0.){
    float ou=rang(1.,v.y),pale=1.-.4*inv.y,f=(H-3.8)/1.7;
    coupe_(col,c.q,G,G2,-.7*ech,.62*ech,fin,pale,.3,e,ou);
    coupe_(col,c.q,D,D2,.7*ech,.62*ech,fin-.14,pale,.7,e,ou);
    coupe_(col,c.q,T,T2,.12,.3*ech,(H-3.85)/1.1,pale,.6,e,ou);                     // la dernière ouvre l'écran d'un bord à l'autre
    if(f>0.&&f<1.){
      float d=gerbe((c.q-but)*vec2(.72,1.),21.,(3.+1.6*sqrt(f))*ech,.16,4.)-2.4*ech*f*f*f;
      pose(col,acier,franc(d+.05*(1.-f),e)*min(1.,5.*(1.-f)),ou);pose(col,blanc,franc(d,e)*min(1.,5.*(1.-f)),ou);
    }
  }
  // un reflet s'allume, bref, là où deux entailles se croisent
  if(gagne>.1)for(int i=0;i<3;i++){
    float j=float(i),n=c.t*.55+j*.37,u=fract(n);vec2 h=hasard(vec2(j*3.3+floor(n),sens+15.));
    pose(col,blanc,franc(scintille(c.q-vec2((h.x-.5)*8.*ech,mix(milieu,v.y+1.2,h.y)),(.35+.4*h.y)*ech*sin(3.1416*min(1.,u*2.))),e)*smoothstep(.1,.5,gagne),rang(.97,v.y));
  }
  // le choc des deux Pokémon : une gerbe d'étincelles blanches
  if(heurt>0.&&heurt<1.){
    float k=1.-heurt,d=gerbe(c.q-v*.5,15.,(1.4+1.2*sqrt(heurt))*ech,.14,6.)-.7*ech*heurt*heurt;
    pose(col,blanc,franc(d,e)*min(1.,2.*k),1.);
  }
  return col;
}`,ni=Jr+`
const vec3 nuit=vec3(.07,.03,.065),prune=vec3(.2,.085,.17),poudre=vec3(.93,.6,.7),or=vec3(.98,.84,.55),nacre=vec3(1.,.965,.94);
// l'irisation : rose poudré, or pâle, blanc nacré, avec un souffle de lilas entre deux ; la couleur glisse avec le pli
vec3 irise(float x){
  x=fract(x)*4.;vec3 lilas=vec3(.78,.62,.86);
  return x<1. ? mix(poudre,nacre,smoothstep(0.,1.,x)) : x<2. ? mix(nacre,or,smoothstep(1.,2.,x)) : x<3. ? mix(or,poudre,smoothstep(2.,3.,x)) : mix(poudre,lilas,sin((x-3.)*3.1416)*.8);
}
// une étincelle à quatre branches effilées, de rayon R, et son point ; de 0 à 1
float etincelle(vec2 p,float R,float e){
  p=abs(p);if(R<e||max(p.x,p.y)>R)return 0.;
  float l=1.-max(p.x,p.y)/R,b=.055*R*l*l;
  return max(clamp((b-min(p.x,p.y))/e+.5,0.,1.)*min(1.,l*2.),smoothstep(e,-e,length(p)-min(.16*R,.07)));
}
// la poussière : trois semis de grains, du plus fin au plus gros, chacun à son éclat. p : le point, dans le courant qui les porte ; dense : de 0 à 1 ; rend le grain (x) et sa teinte (y)
vec2 poudre_(vec2 p,float dense,float t,float e){
  vec2 r=vec2(0.);if(dense<.02)return r;
  for(int i=0;i<3;i++){
    float j=float(i),z=8.5-2.9*j;vec2 g=p*z+j*13.7,k=floor(g),h=hasard(k+j*31.),q=(fract(g)-.5-(h-.5)*.7)/z,u=hasard(k.yx+j*17.+5.);
    float vit=.35+.65*carre(sin(t*(2.+4.*u.x)+u.y*6.3)),R=(.011+.011*j)*(.6+.8*u.y);
    float a=step(u.x,dense*(.95-.12*j))*vit*min(1.,R/(.6*e))*smoothstep(R+e*.7,max(R-e*.7,0.),length(q));
    if(a>r.x)r=vec2(a,h.x+u.x);
  }
  return r;
}
vec3 element(Champ c){
  c.q=droit();
  vec2 v=vise(),inv;
  float e=pas(),ech=clamp(flanc/5.5,.6,1.),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),reste=1.-smoothstep(.05,.6,perdu),ici=ligne(gagne);
  inv=invasion(gagne);chez=c.f;bout=ici;relief=-.3;voile=0.;
  float H=heure(c,inv,2.2),x=c.q.x,y=c.q.y,pale=1.-.5*inv.y;
  vec3 col=nuit;
  pose(col,nuit,.94*tenue(c,gagne,perdu),-.3);
  // l'aurore : elle avance avec la rencontre et reflue avec elle. Trois voiles se suivent, chacun vif à sa lisière, d'où ses rais retombent vers le Pokémon
  float monte=smoothstep(.0,1.,H),lent=bruit(vec2(x*.022,c.t*.035)).r-.5,Y=mix(-1.8,ici+.1,monte)+.3*sin(x*.8+c.t*.45+4.*lent)+1.5*lent,creux=Y-y;
  float vu=monte*reste;
  if(vu>.01&&creux>-1.5){
    voilee(col,mix(prune,nuit,smoothstep(.5,4.5,creux)),smoothstep(-.05,.5,creux)*vu*.95,rang(.3,y));
    for(int i=2;i>=0;i--){
      float j=float(i),pli=x*(.5+.13*j)+1.1*sin(x*.37+c.t*(.3+.09*j)+j*2.1)+j*1.7,d=creux-1.6*j-.42*sin(pli*1.7-c.t*.6)*(1.+.3*j)-(bruit(vec2(x*.045+j*.31,c.t*.04)).g-.5)*1.4;if(d<-.12)continue;
      float serre=.5+.5*sin(pli*2.4+c.t*.35),rais=bruit(vec2(pli*.17+j*.3,y*.012-c.t*.05)).b*.62+bruit(vec2(pli*.46+j*.7,y*.02-c.t*.09)).b*.38;
      float long_=(1.7+1.7*serre)*(1.+.4*gagne),corps=exp(-max(d,0.)/long_)*smoothstep(-.1,.12,d),h=corps*(.42+.95*smoothstep(.32,.68,rais))*(.74+.4*serre);
      h=mix(h,(floor(h*6.)+smoothstep(.25,.75,fract(h*6.)))/6.,.7);                     // des paliers fondus : elle reste dessinée
      vec3 f=irise(pli*.1+d*.12+j*.27-c.t*.05);
      voilee(col,mix(mix(prune*1.5,f*vec3(.86,.72,.84),smoothstep(.1,.5,h)),f,smoothstep(.4,.85,h)),min(1.,h*1.12)*vu*pale*(.86-.12*j),rang(.34+.02*j,y));
      voilee(col,mix(f,nacre,.6),smoothstep(.13,.0,abs(d-.05))*mix(.35,1.,smoothstep(.3,.7,rais*.6+serre*.4))*vu*pale*.75,rang(.4,y));   // la lisière s'embrase là où tombent les rais
    }
  }
  // l'éclosion : un halo poudré autour de lui, d'où la poussière se lève
  float nait=smoothstep(.1,.8,c.n)*(1.-smoothstep(.6,1.8,H))*reste,r=length(c.q-vec2(0.,-.1));
  if(nait>.02)voilee(col,mix(prune,poudre,.45),nait*.55*carre(smoothstep(2.*ech,.2,r)),rang(.32,0.));
  // la poussière d'étoiles : elle déferle en traînées dans le lit de l'aurore, plus dense à sa lisière, et la devance
  vec2 lit=c.q+vec2(.5*sin(y*.45+c.t*.5)+.16*sin(y*1.1-x*.3+c.t*.8),0.);
  float trainee=bruit(vec2(lit.x*.13,y*.028-c.t*.13)).r*.6+bruit(vec2(lit.x*.34+.5,y*.05-c.t*.2)).g*.4,dense=max(vu*smoothstep(-1.1,.25,creux)*(smoothstep(.4,.68,trainee)*.9+.55*exp(-carre(creux/.8))+.1),nait*smoothstep(2.6*ech,.5,r)*.6);
  vec2 g=poudre_(lit-vec2(0.,c.t*1.7),min(dense,1.),c.t,e);
  if(g.x>.01)voilee(col,mix(irise(g.y),nacre,.45),g.x*(1.-.3*inv.y)*reste,rang(.8,y));
  // de plus grandes étincelles s'allument çà et là, chacune à son heure
  if(vu>.02||nait>.02)for(int i=0;i<2;i++){
    float j=float(i),z=(.95+.55*j)/ech;vec2 p=(lit-vec2(0.,c.t*(1.1+.5*j)))*z+j*7.3,b=floor(p),h=hasard(b+3.*j),o=(fract(p)-.5-(h-.5)*.5)/z;
    float a=pow(max(0.,sin(c.t*(1.6+2.*h.y)+h.x*40.)),2.),ou=max(vu*smoothstep(-.7,.3,creux),nait*smoothstep(2.6*ech,.6,r));
    if(h.x>.3)voilee(col,mix(irise(h.y),nacre,.6),etincelle(o,(.16+.3*h.y*h.y)*ech*(.5+.5*a),e)*a*ou*(1.-.35*inv.y),rang(.84,y));
  }
  // l'impact : une étoile de nacre s'ouvre sur l'adversaire, une corolle d'aurore se déploie autour d'elle, et des anneaux de poussière gagnent tout le terrain
  float eclot=(H-2.75)/1.05*step(.001,gagne);
  if(eclot>0.){
    vec2 q=c.q-v;float u=min(eclot,1.),s=clamp((H-2.75)/3.4,0.,1.),l=length(q)/ech,an=atan(q.x,q.y),ouvre=1.-carre(1.-u),ou=rang(.97,v.y),fane=1.-smoothstep(.45,1.,s)*.75;
    // la corolle : des pétales de lumière, longs et fins, nés sous la carte
    float tour=(an+.09*l-c.t*.05)/6.2832,rai=.5*bruit(vec2(tour*2.,.3+c.t*.02)).r+.5*bruit(vec2(tour*5.,.6-c.t*.03)).b,large=smoothstep(.3,.72,rai),R=(1.2+3.6*ouvre)*(.55+.75*large),k=l/max(R,.05);
    float h=carre(max(1.-k,0.))*(.55+1.1*large)*1.5*ouvre;h=mix(min(h,1.),(floor(min(h,1.)*6.)+smoothstep(.25,.75,fract(min(h,1.)*6.)))/6.,.6);
    voilee(col,mix(irise(l*.24-c.t*.08+.1*large),nacre,.7*smoothstep(1.7,.5,l)),smoothstep(.02,.6,h)*.9*fane,ou);
    // trois anneaux de poussière, l'un derrière l'autre
    for(int i=0;i<3;i++){
      float j=float(i),w=clamp((H-2.8-.28*j)/2.3,0.,1.);if(w<=0.||w>=1.)continue;
      float rayon=(.7+(6.6-.9*j)*(1.-carre(1.-w))),d=l-rayon;
      voilee(col,mix(irise(j*.3+.15*sin(an*2.)),nacre,.4),(franc(.03*(1.-w)+.005-abs(d),e/ech)*.8+.35*smoothstep(-.9,0.,d)*step(d,0.))*min(1.,2.*(1.-w)),ou);
      vec2 gr=poudre_(q*4.6/rayon+j*5.,1.1*exp(-carre((d+.35)/(.35+.12*rayon))),c.t,e*4.6/rayon);   // les grains s'écartent avec leur anneau
      if(gr.x>.01)voilee(col,mix(irise(gr.y),nacre,.55),gr.x*min(1.,3.*(1.-w)),ou);
    }
    // l'étoile : huit branches effilées, quatre longues et quatre courtes, qui respirent
    vec2 a=abs(q)/ech,b=abs(tourne(q,.7854))/ech;float bat=1.+.05*sin(c.t*4.),L=(4.6*ouvre+1.4*exp(-carre((u-.6)/.25)))*bat,M=L*.42,px=e/ech;
    float la=max(1.-a.y/(L*.8),0.),lb=max(1.-a.x/L,0.),lc=max(1.-max(b.x,b.y)/M,0.),bord=max(max(.17*la*la*la-a.x,.17*lb*lb*lb-a.y),.12*lc*lc*lc-min(b.x,b.y)),pose_=min(1.,u*3.)*fane;
    voilee(col,mix(poudre,or,.4),smoothstep(-.16,.02,bord)*.45*pose_*step(.02,max(la,max(lb,lc))),ou);
    voilee(col,nacre,franc(bord,px)*pose_,ou);
  }
  // le choc des deux Pokémon : une étoile fine et un souffle de poussière
  if(heurt>0.&&heurt<1.){
    vec2 q=c.q-v*.5;float k=1.-heurt,l=length(q)/ech,w=1.-k*k,d=l-(.3+2.1*w);
    voilee(col,mix(poudre,or,.4),franc(.05*k-abs(d),e/ech)*min(1.,2.*k),1.);
    voilee(col,poudre,smoothstep(1.5,0.,l)*.6*k,1.);
    float z=1.6/(.3+2.1*w);vec2 gr=poudre_(q*z,exp(-carre((d+.3)/.5)),c.t,e*z);if(gr.x>.01)voilee(col,nacre,gr.x*min(1.,2.*k),1.);
    pose(col,nacre,max(etincelle(q,2.3*ech*(.4+.6*w),e),etincelle(tourne(q,.7854),1.2*ech*(.4+.6*w),e))*min(1.,2.5*k),1.);
  }
  return col;
}`,ri=Jr+`
const vec3 suie=vec3(.018,.018,.021),ardoise=vec3(.062,.06,.064),cendre=vec3(.24,.235,.235),perle=vec3(.6,.585,.565),ivoire=vec3(.9,.88,.84),blanc=vec3(1.,.99,.965),verre=vec3(.74,.79,.82);
// une vitre brisée autour de o = 0, à l'échelle de l'arène. Quinze fêlures filent du point d'impact, presque droites ; plus loin, chaque secteur se fend en deux, puis encore en deux.
// Entre deux fêlures, des cassures droites, à des hauteurs propres à chaque secteur : elles ne se rejoignent pas d'un secteur à l'autre, ce serait une toile d'araignée
const float N=15.;
float fele(float m,float r){float k=floor(r*.62),f=r*.62-k;   // l'angle de la fêlure m, à la distance r : elle dévie à peine, d'un trait droit à l'autre
  return .62*(hasard(vec2(m,1.7)).x-.5)+.3*(mix(hasard(vec2(m,k+5.)).y,hasard(vec2(m,k+6.)).y,f)-.5)*min(r,1.)/max(r,.3)*N/6.2832;}
// la corde qui relie deux fêlures écartées de w, du rayon a au rayon b ; k : l'angle, de 0 à 1. Le verre casse droit
float corde(float a,float b,float w,float k){return a*b*sin(w)/max(a*sin(w*k)+b*sin(w*(1.-k)),.001);}
// fil : la distance à la fêlure la plus proche, et à la cassure la plus proche ; pan : deux hasards du morceau, la distance au centre, celle du morceau ; dehors : vers où penche son bord, de −1 à 1
void vitre(vec2 o,out vec2 fil,out vec4 pan,out float dehors){
  float r=length(o),an=atan(o.x,o.y)/6.2832*N+N,b=floor(an),bas=-99.,haut=99.,id=0.;
  for(int i=-1;i<3;i++){float m=mod(b+float(i),N),A=b+float(i)+fele(m,r);if(A<=an){if(A>bas){bas=A;id=m;}}else haut=min(haut,A);}
  float parRayon=r*6.2832/N,cote=min(an-bas,haut-an)*parRayon,seuil=0.;fil=vec2(cote,9.);
  for(int i=0;i<2;i++){                                                            // il se fend au-delà d'une cassure droite, qui ferme le morceau d'avant
    float w=(haut-bas)*6.2832/N,k=(an-bas)/max(haut-bas,.001);vec2 h=hasard(vec2(id*1.7+3.,float(i)*7.+2.)),g=hasard(vec2(id*2.3+9.,float(i)*5.+4.));
    float S=(i==0 ? .75+1.3*h.x : 2.7+2.6*h.x),R=corde(S*(.85+.3*g.x),S*(.85+.3*g.y),w,k);
    fil.y=min(fil.y,abs(r-R)*.94);if(r<R)break;
    seuil=S;
    float m=mix(bas,haut,.32+.36*h.y);id=id*2.+(an>m ? 101. : 100.);if(an>m)bas=m;else haut=m;
    fil.x=min(fil.x,abs(an-m)*parRayon);
  }
  // les cassures du morceau : serrées près de l'impact, rares au loin
  float w=(haut-bas)*6.2832/N,k=(an-bas)/max(haut-bas,.001),l=log(max(r,.02)/.2)/.62,j=floor(l),rang_=-9.;
  for(int i=1;i>-5;i--){                                                           // du dehors vers l'impact : le morceau commence à la première cassure franchie
    float n=j+float(i);vec2 h=hasard(vec2(id*1.31+3.,n+11.)),g=hasard(vec2(id*1.9+17.,n+3.));
    float R0=.2*exp(.62*(n+.7*(g.y-.5))),R=corde(R0*(.72+.56*h.x),R0*(.72+.56*h.y),w,k);
    if(g.x>.12+.11*n){fil.y=min(fil.y,abs(r-R)*.92);if(r>R){rang_=n+1.;break;}}
  }
  vec2 sort=hasard(vec2(id*1.3+2.,rang_*2.1+31.));
  // un morceau sur deux se fend en biais, d'un coin à l'autre
  float moitie=0.;if(sort.y>.5){float pente=.55+.4*sort.x,d=(sort.x>.5 ? 1.-k : k)-(l-rang_+.9)*pente;moitie=step(0.,d);fil.y=min(fil.y,abs(d)*r/length(vec2(1./max(w,.01),pente/.62)));}
  dehors=(k-.5)*2.;pan=vec4(hasard(vec2(id*1.7+moitie*5.+1.,rang_+43.)),r,max(1.3*seuil,.2*exp(.62*rang_)));
}
vec3 element(Champ c){
  c.q=droit();
  vec2 v=vise(),inv;
  float e=pas(),ech=clamp(flanc/5.5,.6,1.),gagne=max(c.gagne,0.),perdu=max(-c.gagne,0.),reste=1.-smoothstep(.05,.6,perdu),ici=ligne(gagne);
  inv=invasion(gagne);chez=c.f;bout=ici;relief=-.3;voile=0.;
  float H=heure(c,inv,1.3),milieu=v.y*.5,l=length(v);
  vec2 d=v/l,p=vec2(dot(c.q,vec2(d.y,-d.x)),dot(c.q,d));                           // dans l'axe de la charge
  vec3 col=ardoise;
  float grain_=bruit(vec2(p.x*.4,p.y*.022-c.t*.5)).b;
  pose(col,ardoise*(.8+.5*grain_),max(.94*tenue(c,gagne,perdu),.8*smoothstep(milieu-1.2,milieu+.6,c.q.y)*smoothstep(.1,.7,inv.x)*reste),-.3);
  // l'élan : des traits de vitesse, d'abord courts autour de lui, puis tendus sur toute la largeur vers l'adversaire
  float elan=smoothstep(.15,.85,c.n),file=elan*(1.-smoothstep(1.1,2.1,H))*reste,nez=l*min(1.,pow(max(H,0.),1.35))*.86;
  if(file>.02){
    float x=p.x/(1.+.035*max(p.y,0.)),n=bruit(vec2(x*1.35,p.y*.024-c.t*1.15)).b,n2=bruit(vec2(x*2.6+.4,p.y*.034-c.t*1.7)).b,ou=smoothstep((1.6+4.4*min(H,1.))*ech,.5*ech,abs(p.x))*smoothstep(nez+1.4-.12*p.x*p.x,nez-1.2-.12*p.x*p.x,p.y)*smoothstep(-3.6,-1.,p.y);
    float s=max(n,n2*.97)+.17*ou*file-.8;
    voilee(col,cendre,franc(s+.05,.012)*ou*file*.9,rang(.4,p.y));voilee(col,ivoire,franc(s,.012)*ou*file*.95,rang(.42,p.y));
  }
  // la charge : une étrave d'air comprimé, épointée, devant lui ; elle s'écrase au contact
  float etrave=smoothstep(-.02,.2,H)*(1.-smoothstep(1.,1.35,H))*reste;
  if(etrave>.02){
    float ecrase=smoothstep(.95,1.3,H),x=p.x/ech,k=(nez+(.95+.25*ecrase)*ech-p.y)/ech-(.62-.42*ecrase)*x*x-.09*x*x*x*x*(1.-ecrase),px=e/ech,n=bruit(vec2(x*.33,p.y*.03-c.t*1.3)).b;   // k : la profondeur derrière le front
    voilee(col,perle,franc(k,px)*smoothstep(2.6,.1,k+.9*(n-.5)*k)*.62*etrave*smoothstep(1.9,.9,abs(x)),rang(.8,p.y));
    voilee(col,ivoire,franc(k,px)*franc(.42-k-.9*max(0.,abs(x)-.9)*.5-.5*(n-.5),px)*etrave*smoothstep(1.7,.8,abs(x)),rang(.82,p.y));
    pose(col,blanc,franc(.1*smoothstep(1.75,.2,abs(x))-abs(k-.1),px)*smoothstep(1.75,1.2,abs(x))*etrave,rang(.84,p.y));
    voilee(col,ivoire,franc(.045*smoothstep(1.4,.1,abs(x))-abs(k-.8-.1*x*x),px)*smoothstep(1.4,1.,abs(x))*etrave*.8,rang(.82,p.y));
  }
  // l'écran adverse se brise comme une vitre, au point de contact : un premier étoilement, puis, si la charge l'emporte, trois craquements qui gagnent tout son terrain, jusqu'aux bords
  float cassure=smoothstep(.95,1.06,H)*reste;
  if(cassure>.01){
    vec2 o=v*.94,q=(c.q-o)/ech,fil;vec4 pan;float dehors;vitre(q,fil,pan,dehors);
    float saut=inv.x*3.2,court=2.2*smoothstep(.95,1.25,H)+3.6*(floor(saut)+smoothstep(0.,.22,fract(saut)))*step(.001,gagne),guerit=inv.y*inv.y;
    float r=pan.z,px=e/ech,passe=court*(.7+.6*hasard(vec2(floor(atan(q.x,q.y)*4.8),7.)).x)*(1.-.5*guerit),chezlui=smoothstep(-1.5,.4,c.q.y-milieu+.9*pan.x),ou=rang(.97,v.y);
    // les morceaux tiennent dans l'écran, à peine basculés : chacun prend la lumière à sa façon, du noir au reflet franc
    float tombe=smoothstep(0.,.3,court*(.6+.35*pan.x)-pan.w)*chezlui*(1.-guerit*smoothstep(.0,.8,inv.y+.5*pan.y)),penche_=pan.x*6.2832;vec2 jour_=vec2(cos(penche_),sin(penche_));
    float lueur=.5+.5*sin(dot(q,jour_)*(1.1+pan.y)+pan.y*30.),clair=step(.8,pan.y);
    vec3 f=mix(suie*1.4,verre*.42,carre(pan.x)*(.35+.65*lueur));f=mix(f,verre*(.5+.4*lueur),clair*.7);
    f=mix(f,verre*.95,franc(.05+.07*pan.x-abs(fract(dot(q,vec2(.8,.6))*.32+pan.x*3.)-.5),px*.32)*(.1+.3*clair)*smoothstep(.3,1.2,r));      // un reflet oblique, que chaque morceau décale
    pose(col,f,tombe*mix(.34+.3*step(pan.x,.4),.95,smoothstep(pan.y*.5,pan.y*.5+.18,inv.x))*cassure,ou);     // d'abord l'image de l'adversaire s'y devine encore
    // la tranche du verre : un fil très fin, blanc, doublé d'une ombre d'un côté et d'un biseau clair de l'autre
    float vif=chezlui*cassure*(1.-.4*inv.y),la=smoothstep(0.,.5,passe-r),lb=smoothstep(0.,.5,passe*.94-r),bord=min(fil.x,fil.y),biseau=smoothstep(.075,.0,bord)*(.5+.5*sign(dehors)*jour_.x);
    voilee(col,verre,biseau*.55*min(la,lb)*vif,ou+.005);
    pose(col,suie,max(franc(.021-fil.x,px)*la,franc(.015-fil.y,px)*lb)*vif*.85,ou+.01);
    float grosse=.011*exp(-.12*r)+.0045,fine=.0055;
    pose(col,mix(verre,blanc,smoothstep(9.,1.,r)),max(la*smoothstep(-.75,.75,(max(grosse,.55*px)-fil.x)/px)*min(1.,grosse/(.55*px)),lb*smoothstep(-.75,.75,(max(fine,.5*px)-fil.y)/px)*min(1.,fine/(.5*px)+.25)*.8)*vif,ou+.02);
    // l'œil de l'impact : le verre y est pilé, blanc
    float pile=smoothstep(.55,.0,r+.35*(bruit(q*.55).b-.5));voilee(col,mix(verre,blanc,step(.5,hasard(floor(q*26.)).x)),pile*vif*.8*(1.-.6*inv.y),ou+.02);
  }
  // le contact : un cône de rayons blancs, jeté dans l'axe de la charge
  float gicle=(H-.95)/1.25;
  if(gicle>0.&&gicle<1.&&reste>.02){
    vec2 q=p-vec2(0.,l*.5);float an=atan(q.x,q.y),lon=length(q)/ech,k=an*17./6.2832*1.7,id=floor(k),w=abs(fract(k)-.5)*2.,h=hasard(vec2(id,sens+13.)).x,L=(2.4+3.4*h)*(1.-carre(1.-gicle))*(1.-gicle*gicle),av=smoothstep(1.15,.75,abs(an));
    float s=(1.-lon/max(L,.01))*(.14+.3*h)-w;   // des aiguilles
    pose(col,blanc,franc(s*lon*.18,e/ech)*av*step(.35,lon)*min(1.,2.4*(1.-gicle))*reste,rang(.98,v.y*.9));
  }
  if(heurt>0.&&heurt<1.){
    float g=gerbe(c.q-v*.5,23.,(1.3+.7*sqrt(heurt))*ech,.13,3.)-1.1*ech*heurt*heurt,k=min(1.,2.*(1.-heurt));
    pose(col,cendre,franc(g+.025,e)*k,1.);pose(col,blanc,franc(g,e)*k,1.);
  }
  return col;
}`,ii=`
vec3 element(Champ c){
  // un souffle : il sort du Pokémon, s'ouvre en éventail et se couche vers les côtés, toujours remué
  vec4 remous=bruit(c.q*vec2(.05,.09)+vec2(c.t*.03,-c.t*.1));
  vec2 q=c.q+vec2(0.,.2);
  q+=(remous.rg-.5)*vec2(1.8,1.3)*smoothstep(.3,2.5,length(q));
  float u=atan(q.x,q.y),v=log(length(q)+.25),dos=abs(u)-1.4;                         // vu de la source, sans déformer : une flamme garde sa rondeur jusqu'au bord
  q.x=mix(.8,.34,smoothstep(.1,1.,c.n))*q.x+.4*q.x/sqrt(1.+q.x*q.x);
  float r=length(q),gagne=max(c.gagne,0.),jeune=1.-smoothstep(.15,.7,c.n),loin=log(1.2+1.9*c.n+2.4*gagne),angle=atan(q.x,q.y)/(1.55+.5*smoothstep(0.,1.4,r)),ouvre=mix(.4,.9+.1*gagne,smoothstep(.12,.95,c.n));
  c.a=angle*.5+.5;c.l=log(r+.12);
  float ardeur=c.e+.6*(1.-c.n),cote=(ouvre-abs(angle))*2.6,poil=bruit(vec2(c.a*5.,c.l*.35-c.t*.3)).b-.5;
  float perdu=smoothstep(.45,.95,-c.gagne),maigre=.6*max(0.,.5-ardeur)+2.*gagne*max(0.,.64-c.e)+3.*perdu;   // le duel tranché, elle se défait en flammes éparses ; vaincue, en braises
  // une masse épaisse où l'air mord des creux en virgule ; entre deux creux il reste une pointe, couchée vers l'arrière
  vec2 g=vec2(u*3.4,(v+dos*(.3+.3*abs(dos))+(remous.b-.5)*.5)*1.9-c.t*2.6);
  float grand=creux(g,c.t),petit=creux(g*vec2(2.1,1.9)+vec2(3.7,-c.t*1.3),c.t+5.),large=smoothstep(-.1,1.1,v);
  float rayons=bruit(vec2(u*.6,v*.1-c.t*.35)).g-.5;                                // près de la source, des traits de feu qui s'écartent
  float dehors=max(.2-cote,0.),langue=crochets(v*1.9+dehors*(.25+.6*dehors)-c.t*2.3+sign(u)*.31,c.t)*smoothstep(-.2,.7,v);
  float f=min(min((loin-c.l)*1.2,cote),.75)+((grand-.42)*1.6+(petit-.42)*.3)*large*(1.-.75*jeune)+rayons*1.1*(1.-large)+.2*jeune;
  f=max(f,min(min((loin-c.l)*1.2+.05,(cote-.2+1.5*langue)*.7),.2+.5*langue*(1.-smoothstep(.3,.9,cote))))-maigre;   // sur ses bords, des langues se dressent et se recourbent ; elles ferment aussi ses trous
  // à plat, du liseré rouge au cœur incandescent : chaque teinte suit le dessin de la précédente
  float coeur=exp(-1.3*length(vec2(c.q.x*.55,c.q.y-carte.y*.62)))*(.45+.8*ardeur);
  float regne=min(1.,gagne*2.),h=f*(.55+.25*ardeur-.22*regne)+coeur*(.75-.35*regne)*net(f)+poil*.1;          // vainqueur, il couvre tout le terrain : plus orangé, il n'éblouit pas
  vec3 col=aplats(h,vec3(.27,.02,.06),vec3(.62,.06,.05),vec3(.91,.26,.04),vec3(1.,.57,.09),vec3(1.,.85,.4),vec4(.03,.09,.33,.69))*(1.+poil*.25-.08*regne);
  float b=braises(c,.7+.35*r)*step(-.3,c.l)*step(c.l,loin+.25)*step(-.1,cote)*(1.-net(f+.05));
  relief=clamp(.25+.35*f,-.1,.7);voile=max(net(f),b);
  return mix(col,vec3(1.,.7,.22),b);
}`,ai=`
vec3 element(Champ c){
  const vec3 encre=vec3(.015,.06,.2),ecume=vec3(.88,.97,1.),clair=vec3(.36,.77,.95);
  // une masse d'eau, d'un bord à l'autre du terrain, monte de derrière le Pokémon ; son front se hérisse de crêtes recourbées qui courent et se reforment
  float x=c.q.x,tete=c.f-(1.-c.n)*(4.2-1.7*exp(-x*x*.3)),penche=x+.6*carre(min(tete,0.));
  vec4 n0=bruit(vec2(penche*.05,c.t*.05));
  float dent=carre(1.-abs(sin(penche*.95+(n0.r-.5)*4.+c.t*.5)))*smoothstep(.2,.65,n0.g),dent2=1.-abs(sin(penche*2.3-(n0.g-.5)*5.-c.t*.8));
  float w=tete+(.68*dent+.2*dent2*dent2)*(.65+.6*c.e)+.07*abs(sin(x*5.7+n0.b*4.+c.t))+.04*abs(sin(x*11.3-c.t*1.7));   // la distance à ce front, vers l'arrière
  // derrière lui, d'autres vagues avancent avec la masse ; chacune monte en aplats jusqu'à sa crête d'écume, festonnée, et porte son ombre devant elle
  float y=c.q.y+3.6*(1.-c.n)-3.4*max(c.gagne,0.),n1=bruit(vec2(x*.07,y*.028-c.t*.03)).r,feston=1.-abs(sin(x*4.6+y+c.t*.4))*.6-abs(sin(x*7.7-y*2.-c.t*.3))*.4;
  float v=y*.62-c.t*.5+(n1-.5)*1.1+(bruit(vec2(x*.06+.3,c.t*.03)).g-.5)*1.7,houle=smoothstep(.25,.7,bruit(vec2(x*.09,floor(v)*.23)).g);         // elle s'enfle par endroits, et meurt ailleurs
  float fil=fwidth(v);v+=.1*feston*houle;
  float u=fract(v),pinceau=bruit(vec2(x*.12,y*.2-c.t*.12)).b-.5;
  vec3 col=aplats(u*(.5+.55*houle)+pinceau*.2,encre,vec3(.02,.15,.4),vec3(.04,.31,.64),vec3(.13,.52,.83),clair,vec4(.09,.36,.64,.88));
  col*=1.+pinceau*.3;
  // les courants : de minces filets clairs, entraînés vers l'avant
  col=mix(col,clair,trait(bruit(vec2(x*.09+.4,y*.13-c.t*.14)).r-.5,.011)*.7);
  float haut=1.-u,mousse=houle*(.05+.15*feston),filet=trait(haut-mousse-.06-.05*n1,.012)*smoothstep(.3,.45,feston);
  col=mix(col,ecume,1.-smoothstep(-1.,1.,(haut-mousse)/(fil*1.3)));
  col=mix(col,ecume,filet*smoothstep(.15,.3,houle)*.85);
  col=mix(encre,col,smoothstep(0.,1.,min(u,haut)/(fil*1.6+.01)));
  // le rouleau de tête : sous l'écume, la lame claire que la lumière traverse, puis son creux sombre
  float lame=(.05+.42*dent+.12*feston)*(1.-.75*max(c.gagne,0.)),vitre=lame+.06+.6*dent+.25*n0.r*feston;
  col=mix(col,encre,(1.-net(w-vitre-.1-.35*dent))*.75);
  col=mix(mix(vec3(.13,.52,.83),clair,net(vitre-w-.12-.2*dent)),col,net(w-vitre));
  col=mix(ecume,mix(encre,col,net(w-lame-.03)),net(w-lame));
  col=mix(col,vec3(.6,.87,.98),trait(w-lame*.5,.02)*smoothstep(.3,.5,feston));
  float nappe=net(w);
  // l'écume qui bout sur le front
  if(abs(w)<.6){
    float b=smoothstep(0.,.07,bulles(vec2(x*2.7+c.t*.3,w*2.7),c.t)+.25-.2*max(c.gagne,0.)-abs(w-.02)*2.6);   // pas de dérivée dans une branche : elle est fausse à son bord
    col=mix(col,ecume,b);nappe=max(nappe,b);
  }
  relief=-.3+smoothstep(-.1,.1,w)*(1.-smoothstep(.1,.9,c.f))*(.55+.8*dent);voile=nappe*.96;
  return mix(col,ecume,reflets(vec2(x*.8,y*2.2-c.t*1.1+n1*3.))*step(.9,w));
}`;function oi(e,t,n,r,i){let a=_r(n,r,i),o=t+3.6*(1-i.course[r])-3.4*Math.max(0,i.victoire*(r?-1:1));return[-3.5,0,3.5].map(t=>{let n=Math.floor(o*.62-a*.5+(e(t*.07,o*.028-a*.03,0)-.5)*1.1+(e(t*.06+.3,a*.03,1)-.5)*1.7),i=Math.min(1,Math.max(0,(e(t*.09,n*.23,1)-.25)/.45));return{rang:n,houle:i*i*(3-2*i),cote:r?-t:t}})}var si={Fire:{lueur:[1,.5,.1],aspect:ii},Water:{lueur:[.25,.7,1],aspect:ai},Grass:{lueur:[.5,.88,.25],aspect:hr,portee:8},Electric:{lueur:[1,.8,.2],aspect:yr,portee:8},Dragon:{lueur:[.7,.3,1],aspect:br,portee:8,dessins:()=>({tete:Cr()})},Ice:{lueur:[.45,.85,1],aspect:Nr,portee:9},Rock:{lueur:[.78,.64,.48],aspect:Pr,portee:9},Ground:{lueur:[.95,.62,.25],aspect:Fr,portee:9},Psychic:{lueur:[1,.3,.9],aspect:zr,portee:9,tord:!0},Ghost:{lueur:[.6,.38,1],aspect:Br,portee:9},Dark:{lueur:[.95,.1,.3],aspect:Vr,portee:9},Flying:{lueur:[.62,.7,.84],aspect:Ur,portee:9},Bug:{lueur:[.3,.33,.14],aspect:Kr,portee:9},Poison:{lueur:[.42,.22,.45],aspect:qr,portee:9},Fighting:{lueur:[1,.5,.12],aspect:Zr,portee:9,dessins:()=>({poings:Xr()})},Steel:{lueur:[.78,.8,.84],aspect:ti,portee:9},Fairy:{lueur:[1,.62,.82],aspect:ni,portee:9},Normal:{lueur:[.92,.9,.86],aspect:ri,portee:9}},ci=(e,t=si)=>e?.length===2&&e.every(e=>!!e&&Object.hasOwn(t,e))?e:null,li=`
uniform sampler2D grain;uniform float temps,front,victoire,centre,bord,avance,tension,heurt;uniform vec2 forces,energies,courses,impact,carte;uniform vec4 cartes;varying vec2 vDalle;
struct Champ{vec2 q;float f,a,l,e,n,gagne,t;};
float voile,relief;
vec4 bruit(vec2 p){return texture2D(grain,p);}
vec2 hasard(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+19.19);return fract(vec2(p.x+p.y,p.x*p.y)*vec2(43.7,91.3));}
float carre(float x){return x*x;}                                                // pow() d'un nombre négatif est indéfini
float net(float x){return smoothstep(-.75,.75,x/max(fwidth(x),1e-4));}           // un bord franc, lissé sur un pixel
// un trait autour de x = 0, d'épaisseur e ; plus fin qu'un pixel, il pâlit au lieu de se rompre
float trait(float x,float e){float f=max(fwidth(x),1e-4),g=max(e,.6*f);return (1.-smoothstep(-.75,.75,(abs(x)-g)/f))*e/g;}
// cinq teintes à plat, du trait d'encre au plus vif, séparées aux seuils s
vec3 aplats(float h,vec3 c0,vec3 c1,vec3 c2,vec3 c3,vec3 c4,vec4 s){
  return mix(mix(mix(mix(c0,c1,net(h-s.x)),c2,net(h-s.y)),c3,net(h-s.z)),c4,net(h-s.w));
}
// la distance au plus proche des creux semés dans le plan ; ils dérivent. Chacun est une virgule : ronde vers la source, effilée et courbée dans le sens du courant (y)
float creux(vec2 p,float t){
  float d=9.;vec2 g=floor(p);
  for(int y=-1;y<=2;y++)for(int x=-1;x<=1;x++){
    vec2 j=g+vec2(x,-y),r=hasard(j+7.),e=p-j-.5-.28*sin(t*(1.1+r.y)+r*6.3);
    float queue=max(e.y+.1,0.);
    e.x+=(r.x-.5)*1.4*queue*queue;
    d=min(d,length(vec2(e.x*(1.+1.5*queue*queue),e.y*(e.y>0. ? .55 : 1.1)))*(.85+.4*r.y));
  }
  return d;
}
// une rangée de crochets, ronds au creux, vifs à la pointe, de hauteurs inégales : de 0 à 1
float crochets(float s,float t){
  float q=fract(s);vec2 r=hasard(vec2(floor(s),3.));float p=.3+.4*r.y;
  return carre(q<p ? q/p : (1.-q)/(1.-p))*(.45+.55*r.x)*(.8+.2*sin(t*(2.+2.*r.y)+r.x*6.3));
}
// des disques qui fondent les uns dans les autres : la vapeur. > 0 dedans
float bulles(vec2 p,float t){
  float k=0.;vec2 g=floor(p);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 j=g+vec2(x,y),r=hasard(j+31.);
    k+=carre(max(0.,1.-length(p-j-.5-.32*sin(t*.7+r*6.3))/(.8+.4*r.x)));
  }
  return k-.62;
}
// des braises en losange, emportées par le souffle
float braises(Champ c,float petit){
  float b=0.;
  for(int i=0;i<2;i++){
    float n=19.+16.*float(i);
    vec2 g=vec2(c.a*n+float(i)*.4,c.l*n*.16-c.t*(.8+.5*float(i))),k=floor(g),r=hasard(k+n),e=abs(fract(g)-.25-.5*r)*petit;
    b=max(b,net(.1+.06*r.x-e.x-e.y*.7)*step(.62-.3*c.e,r.y));
  }
  return b;
}
// des éclats de lumière à plat, couchés dans le sens du courant
float reflets(vec2 g){
  vec2 k=floor(g),r=hasard(k+5.),e=abs(fract(g)-.3-.4*r)/vec2(.22+.12*r.x,.09);
  return net(1.-e.x-e.y)*step(.8,r.y);
}
float ombre(vec2 c){vec2 q=abs(vDalle-c)-carte*.5;return 1.-smoothstep(-.1,.5,length(max(q,0.))+min(max(q.x,q.y),0.));}
// ce que voit au point p le Pokémon en c ; sens : 1 en haut, −1 en bas ; f : la distance à la rencontre, chez lui
Champ champ(vec2 p,vec2 c,float sens,float f,float e,float n,float gagne){
  return Champ((p-c)*sens,f,0.,0.,e,n,gagne,temps+sens*3.+.55*(1.-carre(1.-heurt)*(1.-heurt))-.1*tension);
}
// ce qu'un camp projette chez l'autre : des larmes, la pointe en arrière
float projections(vec2 p,float camp,float t,float ampleur){
  float n=0.;
  for(int i=0;i<2;i++){
    float j=float(i),k=1.5+1.2*j;
    vec2 g=vec2(p.x*k+.5*sin(p.y*1.3+p.x*.7+j*2.),p.y*k*.6+camp*t*(1.9+j)),r=hasard(floor(g)+j*17.+camp*5.),e=(fract(g)-.25-.5*r)/vec2(k,k*.6);
    float R=(.045+.05*r.x)/(1.+.7*j)*ampleur,s=1.-clamp((e.y*camp+R*2.5)/max(R*5.,1e-3),0.,1.);
    n=max(n,net(R*2.1*sqrt(s)*(1.-s)-abs(e.x))*step(.01,s)*step(s,.99)*step(.012,R)*step(.62,r.y));
  }
  return n;
}
// l'éclaboussure du choc : des éclats en goutte lancés du point d'impact, un sur deux de chaque élément (x : en haut, y : en bas)
vec2 eclats(vec2 q,float h){
  vec2 n=vec2(0.);
  for(int i=0;i<22;i++){
    float j=float(i);
    vec2 r=hasard(vec2(j*3.7+1.,j*1.9+2.));
    float an=(j+r.x*.9)*.2856,loin=(.7+2.7*r.y)*(1.-carre(1.-h)),taille=(.07+.1*r.x)*(1.-h);
    vec2 u=vec2(cos(an),sin(an)),e=vec2(dot(q,u)-loin,dot(q,vec2(-u.y,u.x)));
    float a=step(.004,taille)*step(-taille*4.9,e.x)*net(taille*(e.x<0. ? max(0.,1.+e.x/(taille*5.)) : 1.)-length(vec2(max(e.x,0.),e.y)));
    n=max(n,mod(j,2.)<1. ? vec2(a,0.) : vec2(0.,a));
  }
  return n;
}
// ce que le vainqueur laisse au vaincu : il s'ouvre devant sa carte et file de part et d'autre. y : vers l'avant. > 0 dedans
float sillage(float y,float x){return .8-.3*max(-y,0.)-length(vec2(x,max(y,0.)*.9));}
vec3 ton(vec3 c,float force){return mix(c*c,c,min(1.,.4+.6*force))*force;}       // affaibli, un élément garde une teinte franche
// La rencontre barre le terrain d'un bord à l'autre, sans ligne droite : s, négatif chez l'élément du haut. Le vainqueur la repousse, d'abord au point d'impact,
// jusqu'à couvrir le terrain ; il contourne le Pokémon vaincu, qui garde autour de sa carte ce qui lui reste. p : le point, remué ; b : son grain ; seul : 1 si un élément est seul.
float rencontre(inout vec2 p,out vec4 b,float seul){
  vec2 q=p-impact;float t=temps;
  vec4 a=bruit(vec2(p.x*.085+t*.03,p.y*.06-t*.02));
  b=bruit(p*vec2(.17,.13)+(a.rg-.5)*.3+vec2(-t*.06,t*.05));
  float elan=1.-smoothstep(-1.6,1.6,abs(q.x)+(b.r-.5)*2.4-avance*10.),onde=((a.r-.5)*1.7+(b.g-.5)*1.1+(.5-abs(b.r-.5)*2.)*.5)*(.7+.45*tension);
  float s=p.y-centre-front*(bord+1.)*(.72+.28*elan)+onde,contact=exp(-abs(s)*1.1)*(1.-seul);
  float referme=1.8*smoothstep(.2,.6,1.-abs(front)/max(abs(victoire),.01));       // le vaincu parti, le vainqueur se referme sur sa place avant de refluer
  if(front>0.)s=max(s,sillage(cartes.w-p.y,p.x-cartes.z)+onde*.8-referme);
  if(front<0.)s=min(s,referme+onde*.8-sillage(p.y-cartes.y,p.x-cartes.x));
  p+=(b.rg-.5)*contact*(.25+.6*tension);                                         // des remous, là où ils se touchent
  return s;
}
// ce que peint une signature, en 64 bits : couleur (de 0 à 2) et voile sur 12 bits, relief (de −1 à 1) sur 16. Une seule sortie : avec deux, le pilote recompile à la première image
uvec2 serre(vec3 c,float v,float r){
  uvec4 k=uvec4(clamp(vec4(c*.5,v),0.,1.)*4095.+.5);
  return uvec2(k.r|k.g<<12|(k.a&255u)<<24,k.b|(k.a>>8)<<12|uint(clamp(r*.5+.5,0.,1.)*65535.+.5)<<16);
}
vec4 couleur(uvec2 i){return vec4(uvec4(i.x&4095u,i.x>>12&4095u,i.y&4095u,i.x>>24|(i.y>>12&15u)<<8))/4095.*vec4(2.,2.,2.,1.);}
float saillie(uvec2 i){return float(i.y>>16)/32767.5-1.;}
float seulement(){return 1.-min(forces.x,forces.y)/max(max(forces.x,forces.y),1e-4);}
`,ui=`
layout(location=0) out highp uvec4 image;
void main(){
  vec2 p=vDalle;vec4 b;float s=rencontre(p,b,seulement());bool haut=sens>0.;
  voile=0.;relief=-1.;
  vec3 col=element(champ(p,haut ? cartes.xy : cartes.zw,sens,-sens*s,haut ? energies.x : energies.y,haut ? courses.x : courses.y,sens*victoire));
  image=uvec4(serre(col,voile,relief),0u,0u);
}`,di=Er+Lr+`
uniform highp usampler2D imageHaut,imageBas;uniform vec3 lueurHaut,lueurBas;uniform vec2 portees,tordent;uniform vec4 cadre;
// où lire, au pixel près, ce que Psy, en c, tord chez l'autre, sans sortir de l'écran du plateau (cadre : son centre, ses demi-côtés) ; sens : le sien ; force : de 0 à 1. Vaincu, il lâche prise
vec2 tordu(vec2 c,vec2 v,float sens,float n,float force){
  float gagne=max(sens*victoire,0.),part=assaut(n);
  force*=(1.-smoothstep(0.,.35,-sens*victoire))*min(1.,cadre.z/6.);   // un terrain étroit se tord moins
  vec2 ou=vDalle+distorsion((vDalle-c)*sens,v,part,gagne,part,max(.35*part,gagne),temps+sens*3.)*sens*force;
  return gl_FragCoord.xy+inverse(mat2(dFdx(vDalle),dFdy(vDalle)))*(clamp(ou,cadre.xy-cadre.zw,cadre.xy+cadre.zw)-vDalle);
}
// entre quatre pixels : un bord déplacé reste lisse
vec4 entre(highp usampler2D image,vec2 p){
  vec2 f=fract(p-.5);ivec2 i=ivec2(floor(p-.5)),m=textureSize(image,0)-1,u=ivec2(1,0);
#define LU(k) couleur(texelFetch(image,clamp(i+k,ivec2(0),m),0).rg)
  return mix(mix(LU(u.yy),LU(u.xy),f.x),mix(LU(u.yx),LU(u.xx),f.x),f.y);
}
void main(){
  float fort=max(forces.x,forces.y);
  if(fort<.004)discard;
  vec2 p=vDalle,q=p-impact;vec4 b;
  float t=temps,seul=seulement(),o=length(q*vec2(1.,1.15)),choque=heurt>0.&&heurt<1. ? 1.-heurt : 0.,s=rencontre(p,b,seul);
  ivec2 ici=ivec2(gl_FragCoord.xy);
  uvec2 ih=texelFetch(imageHaut,ici,0).rg,ib=texelFetch(imageBas,ici,0).rg;
  vec4 h4=couleur(ih),c4=couleur(ib);
  if(tordent.x>0.){vec2 l=tordu(cartes.xy,cartes.zw-cartes.xy,1.,courses.x,tordent.x);ib=texelFetch(imageBas,clamp(ivec2(l),ivec2(0),textureSize(imageBas,0)-1),0).rg;c4=entre(imageBas,l);}
  if(tordent.y>0.){vec2 l=tordu(cartes.zw,cartes.zw-cartes.xy,-1.,courses.y,tordent.y);ih=texelFetch(imageHaut,clamp(ivec2(l),ivec2(0),textureSize(imageHaut,0)-1),0).rg;h4=entre(imageHaut,l);}
  vec3 h=h4.rgb,c=c4.rgb;float vh=h4.a,vb=c4.a,rh=saillie(ih),rb=saillie(ib);
  // qui passe devant : chacun chez soi, la forme la plus saillante l'emporte ; là où l'un n'est pas, on voit l'autre
  float f=s+((mix(max(rb,-.3),-.3,min(1.,max(victoire,0.)*1.6))+.3)*portees.y-(mix(max(rh,-.3),-.3,min(1.,max(-victoire,0.)*1.6))+.3)*portees.x)*.55;   // repoussé, il ne mord plus sur l'autre
  float m=max(portees.x,portees.y)>8. ? smoothstep(-.75,.75,f/max(fwidth(s),1e-4)) : net(f);   // Glace, Roche, Sol : leurs formes ont chacune leur relief ; f saute de l'une à l'autre, seule s dit la taille d'un pixel
  vec3 clairHaut=min(lueurHaut+.36,1.),clairBas=min(lueurBas+.36,1.),teinteHaut=ton(h,forces.x)*vh,teinteBas=ton(c,forces.y)*vb,col=mix(teinteHaut+teinteBas*(1.-vh),teinteBas+teinteHaut*(1.-vb),m);
  float seuls=(1.-seul)*(1.-step(1.5,max(portees.x,portees.y))*smoothstep(.42,.55,max(rh,rb)));   // une forme qui passe par-dessus a déjà son trait : pas de liseré autour d'elle
  float sommet=mix(forces.x,forces.y,m),lisere=trait(f,.03+.05*b.g+.08*exp(-carre(abs(q.x)-8.*heurt))*choque)*vh*vb*seuls;
  col=mix(col,mix(clairHaut,clairBas,m)*sommet,lisere*.9);
  col=mix(col,col*.18,trait(f,.018)*vh*vb*seuls);
  float opaque=1.-(1.-vh*min(1.,forces.x*1.3))*(1.-vb*min(1.,forces.y*1.3));
  // au choc, une bouffée de vapeur s'ouvre en anneau, à deux tons
  vec2 coule=step(portees,vec2(1.));   // 1 : un élément qui éclabousse (Feu, Eau)
  float nuee=exp(-carre((o-.4-2.3*(1.-carre(choque)))/.6))*choque*1.15*(1.-seul)*coule.x*coule.y;
  if(nuee>.12){
    vec2 g=vDalle*1.5+(b.rg-.5)*1.2+vec2(t*.3,-t*.8);
    float gonfle=(nuee-.8)*1.1,v=min(bulles(g,t)+gonfle,nuee*2.-.3),clair=smoothstep(0.,.05,bulles(g+vec2(.16,.26),t)+gonfle-.12),bouffee=smoothstep(0.,.05,v)*(.45+.35*clair)*min(1.,fort*1.2);
    vec3 teinte=mix(vec3(.5,.52,.68),vec3(.86,.88,.96),clair)*fort;
    col=mix(col,teinte,bouffee);opaque=max(opaque,bouffee);
  }
  // les gerbes : chacun éclabousse l'autre, par bouquets
  float bouquet=smoothstep(.42,.58,b.g+.25*tension)*(1.-seul)*smoothstep(.2,.4,tension);
  vec2 g=vec2(projections(vDalle,-1.,t,bouquet*smoothstep(-.3,.1,s)*(1.-smoothstep(1.3,1.9,s))),projections(vDalle,1.,t,bouquet*(1.-smoothstep(-.1,.3,s))*smoothstep(-1.9,-1.3,s)));
  if(choque>0.&&o<4.2){
    g=max(g,eclats(q,heurt));
    // l'onde du choc : un trait de pinceau qui s'ouvre et se rompt
    float ondule=bruit(q/max(o,.01)*.16+.31).r,loin=o-(.25+2.1*(1.-carre(choque)))*(.72+.6*ondule),large=.1*choque*smoothstep(.3,.62,ondule+.25*choque);
    g=max(g,vec2(1.-m,m)*trait(loin,max(large,1e-4)));
    // l'éclair de l'impact, en étoile
    float pointe=abs(fract(atan(q.y,q.x)*1.7507)-.5),eclair=net((.2+1.1*pointe*pointe*4.*(.5+ondule))*smoothstep(.55,1.,choque)-o);
    col=mix(col,vec3(1.,.97,.86),eclair*.9);opaque=max(opaque,eclair*.9);
  }
  g*=coule;
  col=mix(mix(col,mix(lueurHaut,vec3(1.),.25)*fort,g.x),mix(lueurBas,vec3(1.),.25)*fort,g.y);opaque=max(opaque,max(g.x,g.y)*fort);
  float v=abs(vDalle.y-centre)/bord,score=exp(-carre(carre(vDalle.x/1.9))-carre((vDalle.y+bord-.4)/.6)),sombre=max(max(ombre(cartes.xy),ombre(cartes.zw)),score);
  col*=mix(vec3(1.),.14+.44*col/max(max(col.r,col.g),max(col.b,.01)),sombre);                                                      // les Pokémon, leur carte et le score se détachent
  col*=mix(1.,.4,smoothstep(.58,.9,v));                                          // l'écran s'éteint vers son bord
  gl_FragColor=vec4(col,opaque*.96);
}`;function fi(){let e=(e,t)=>{let n=new Float32Array(262144);for(let r=0,i=6,a=.5/(1-.5**t);r<t;r++,i*=2,a/=2){let t=Float32Array.from({length:i*i},(t,n)=>{let i=Math.sin(n*127.1+r*74.7+e*53.3)*43758.5453;return i-Math.floor(i)});for(let e=0;e<512;e++)for(let r=0;r<512;r++){let o=r/512*i,s=e/512*i,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=u*u*(3-2*u),p=d*d*(3-2*d),m=(c+1)%i,h=(l+1)%i;n[e*512+r]+=a*((t[l*i+c]*(1-f)+t[l*i+m]*f)*(1-p)+(t[h*i+c]*(1-f)+t[h*i+m]*f)*p)}}return n},t=[e(1,2),e(2,2),e(3,4)],n=new Uint16Array(1048576).fill(h.toHalfFloat(1));t.forEach((e,t)=>e.forEach((e,r)=>{n[r*4+t]=h.toHalfFloat((e-.5)*1.3+.5)}));let r=new m(n,512,512,Ae,S);return r.wrapS=r.wrapT=Me,r.minFilter=r.magFilter=j,r.needsUpdate=!0,r}function pi(e,t){return(n,r,i)=>{let a=n*t-.5,o=r*t-.5,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=(n,r)=>h.fromHalfFloat(e[((r%t+t)%t*t+(n%t+t)%t)*4+i]);return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u}}function mi(e,t,n,r,i){let a=fi(),o=new Se(r,i).rotateX(-Math.PI/2),s=new Map,c={grain:{value:a},temps:{value:0},front:{value:0},victoire:{value:0},centre:{value:0},bord:{value:1},avance:{value:0},tension:{value:0},heurt:{value:0},forces:{value:new U},energies:{value:new U},courses:{value:new U},impact:{value:new U},cartes:{value:new qe},carte:{value:new U(1,1)}};e.initTexture(a);let l=[0,1].map(()=>new Ye(1,1,{format:je,type:Ke,internalFormat:`RG32UI`,minFilter:ge,magFilter:ge,depthBuffer:!1})),u=`varying vec2 vDalle;void main(){vec4 m=modelMatrix*vec4(position,1.);vDalle=m.xz;gl_Position=projectionMatrix*viewMatrix*m;}`,d=new Pe({uniforms:{...c,imageHaut:{value:l[0].texture},imageBas:{value:l[1].texture},lueurHaut:{value:new W},lueurBas:{value:new W},portees:{value:new U(1,1)},tordent:{value:new U},cadre:{value:new qe}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:u,fragmentShader:li+di}),f=new F(o,d),p=new B,m=new F(o),h=new U;f.position.y=-.003,f.renderOrder=-.5,f.visible=!1,m.matrixAutoUpdate=m.frustumCulled=!1,p.add(m);let g={value:r/2},_=e=>(s.has(e)||s.set(e,new Pe({uniforms:{...c,sens:{value:1},flanc:g,...Object.fromEntries(Object.entries(si[e].dessins?.()??{}).map(([e,t])=>[e,{value:t}]))},glslVersion:b,blending:0,depthTest:!1,depthWrite:!1,vertexShader:u,fragmentShader:li+`uniform float sens;`+si[e].aspect+ui})),s.get(e)),v=[];return{plan:f,grain:a,lis:pi(a.image.data,a.image.width),prepare:r=>{let i=r.filter((e,t)=>Object.hasOwn(si,e)&&!s.has(e)&&r.indexOf(e)===t);i.length&&!s.size&&e.compile(new F(o,d),n,t),e.setRenderTarget(l[0]);for(let t of i)m.material=_(t),e.compile(p,n);e.setRenderTarget(null)},regle:(e,t,n,r,i,a)=>{if(f.visible=!!e&&!!t&&t.force.some(e=>e>.004),!f.visible){l.forEach(e=>e.setSize(1,1));return}let{force:o,energie:s,front:u,victoire:p,course:m,tension:h,heurt:g}=t,_=(n[0].z+n[1].z)/2;v=e;for(let[e,t]of Object.entries({temps:a,tension:h,heurt:g,centre:_,bord:i/2,front:u,victoire:p,avance:Math.abs(u)}))c[e].value=t;c.forces.value.set(o[0],o[1]),c.energies.value.set(s[0],s[1]),c.courses.value.set(m[0],m[1]),c.impact.value.set((n[0].x+n[1].x)/2,_),c.cartes.value.set(n[0].x,n[0].z,n[1].x,n[1].z),c.carte.value.set(...r),d.uniforms.lueurHaut.value.set(...si[v[0]].lueur),d.uniforms.lueurBas.value.set(...si[v[1]].lueur),d.uniforms.portees.value.set(...v.map(e=>si[e].portee??1)),d.uniforms.tordent.value.set(...v.map((e,t)=>si[e].tord?v[1-t]===e?.25:1:0))},peint:()=>{if(!f.visible)return;e.getDrawingBufferSize(h),f.updateWorldMatrix(!0,!1),m.matrix.copy(f.matrixWorld),g.value=r/2*f.matrixWorld.elements[0];let t=f.matrixWorld.elements;d.uniforms.cadre.value.set(t[12],t[14],g.value-.03,i/2*t[10]-.03),e.autoClear=!1,l.forEach((t,r)=>{t.setSize(h.x,h.y),m.material=_(v[r]),m.material.uniforms.sens.value=r?-1:1,e.setRenderTarget(t),e.render(p,n)}),e.setRenderTarget(null),e.autoClear=!0},dispose:()=>{a.dispose(),s.get(`Dragon`)?.uniforms.tete.value.dispose(),o.dispose(),d.dispose();for(let e of[...s.values(),...l])e.dispose()}}}var $=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)},hi=`mat3 tourne(vec3 a,float t){float c=cos(t),s=sin(t);return mat3(c+a.x*a.x*(1.-c),a.y*a.x*(1.-c)+a.z*s,a.z*a.x*(1.-c)-a.y*s,a.x*a.y*(1.-c)-a.z*s,c+a.y*a.y*(1.-c),a.z*a.y*(1.-c)+a.x*s,a.x*a.z*(1.-c)+a.y*s,a.y*a.z*(1.-c)-a.x*s,c+a.z*a.z*(1.-c));}`,gi=`attribute vec3 coeur;attribute vec4 alea;varying vec2 p;varying float cote,parti;varying vec3 lieu;varying vec4 sort;
${hi}
void pose(vec3 q){vec4 m=modelViewMatrix*vec4(q,1.);lieu=m.xyz;gl_Position=projectionMatrix*m;}`,_i=`varying float cote,parti;varying vec3 lieu;varying vec4 sort;
float jour(){vec3 n=normalize(cross(dFdx(lieu),dFdy(lieu)));return dot(n*sign(n.z),normalize(vec3(-.45,.6,.65)));}`,vi=`float vent(){return mod(floor(graine),2.)<1. ? 1. : -1.;}
float quitte(vec2 q){return 570.+185.*clamp((q.x*vent()+.5)*.68+.34*bruit(q*.5+graine*.31).r+.1*(bruit(q*2.1).b-.5),0.,1.);}`,yi=`void pose(inout vec3 o,inout float a,vec3 c,float m){o=mix(o,c,m);a=max(a,m);}
vec3 vert(float l){return mix(mix(vec3(.08,.3,.06),vec3(.27,.6,.11),smoothstep(.05,.55,l)),vec3(.6,.86,.27),smoothstep(.55,1.05,l));}
void touffe(inout vec3 o,inout float a,vec2 v,float an,float T,float clair){
  for(int n=0;n<5;n++){
    float e=n==0 ? -1.2 : n==1 ? 1.2 : n==2 ? -.6 : n==3 ? .6 : 0.,L=T*(n<2 ? .74 : n<4 ? .92 : 1.06),z=an+e;vec2 d=vec2(cos(z),sin(z)),n1=vec2(-d.y,d.x);
    float u=dot(v,d)/L+.04,w=dot(v,n1)/L-.2*e*u*u;if(u<=0. || u>=1.)continue;
    float large=.5*pow(u,.75)*pow(1.-u,.5),D=(large-abs(w))*L;if(D<-.004)continue;
    pose(o,a,vec3(.03,.13,.035),smoothstep(-.004,-.0005,D));pose(o,a,vert(.12+.5*u+.3*(w/large)*dot(n1,vec2(-.6,-.8))+clair),smoothstep(.0015,.006,D));
  }
}`,bi=`
${vi}
${yi}
// trois cordons de mousse montent en biais, de gauche à droite ; x : l'écart au plus proche, y : son rang
vec2 cordon(vec2 q){
  float v=q.y+.52*q.x+.07*(bruit(q*.6+graine*.19).r-.5)+.018*sin(q.x*9.+graine),d=9.,k=0.;
  for(int i=0;i<3;i++){float e=abs(v-(.47-.47*float(i)));if(e<d){d=e;k=float(i);}}return vec2(d,k);}
// quand la mousse atteint ce point : par le pied, ou le long d'un cordon qui s'élargit
float atteint(vec2 q){
  vec4 g=bruit(q*.55+graine*.11);float veine=1.-min(1.,abs(bruit(q*.9+graine*.23).b-.5)*7.);vec2 c=cordon(q);
  return max(45.,min(45.+(H*.5-q.y)*470.,135.+c.y*38.+(q.x+.5)*120.+max(0.,c.x-.035)*1900.)+(g.r-.5)*150.-veine*26.);}
float bord(vec2 q){return boite(q,.07)+.05*(bruit(q*1.9+.15).b-.42)+.03*(bruit(q*5.1).b-.5);}
float etire;
// un point du tapis, ramené sur la carte d'avant l'affaissement
vec2 origine(vec2 m){return vec2(m.x,H*.5-(H*.5-m.y)*etire);}
// la mousse : un tapis bombé, et ses touffes posées rang sur rang, du haut vers le pied ; elles se couchent quand le vent se lève
vec4 mousse(vec2 q,float fond,float gonfle){
  const float P=.128;
  float R=bruit(q*.4+.2).r,bosse=.48+(R-bruit((q+vec2(.05,.07))*.4+.2).r)*3.4+(R-.5)*.6+gonfle,a=fond,leve=temps(470.,580.);vec3 o=vert(bosse*.55-.05)*a;
  vec2 b=q/P;float rang=floor(b.y);
  for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
    float y=rang+float(j),dec=.5*mod(y,2.);vec2 c=vec2(floor(b.x-dec)+float(i),y);float h=hasard(c),h2=hasard(c+31.),h3=hasard(c+57.);
    vec2 m=(c+vec2(.5+dec,.5)+.62*(vec2(h,h2)-.5))*P,v=q-m;if(dot(v,v)>.0225)continue;
    vec2 l=origine(m);if(boite(l,.07)>-.004)continue;
    float t=clamp((ms-atteint(l)-5.)/100.,0.,1.)-1.,g=(1.+2.5*t*t*t+1.5*t*t)*(1.-smoothstep(0.,1.,(ms-quitte(m))/35.));if(g<=.03)continue;
    o*=1.-.4*smoothstep(.085,.0,length(v*vec2(1.,1.25)-vec2(.008,.03)))*g;                                                // son ombre sur le tapis
    touffe(o,a,v,-1.57+(h3-.5)*1.7+leve*(vent()*.5+.2*sin(ms*.055-m.x*vent()*7.+h*2.)),(.085+.045*h2)*g,(bosse-.48)*.9+.12*(h-.5));
  }
  return vec4(o,a);
}
void main(){
  float boit=temps(200.,430.),tombe=temps(430.,620.);tombe=tombe*tombe*(3.-2.*tombe);
  // la carte, vidée, s'affaisse un peu ; pied : la hauteur au-dessus de son bas
  float pied=H*.5-p.y,creux=.5*(bruit(vec2(p.x*.5+graine*.13,.2)).r-.5)+.12*cos(p.x*5.),k=1.-tombe*(.11+.22*creux),mou=boit*(1.-.5*tombe);
  // près de s'arracher, le tapis s'étire dans le sens du vent
  float tire=1.-clamp((quitte(p)-ms)/85.,0.,1.);vec2 e=vec2(p.x-vent()*.09*tire*tire,0.),q=e+vec2(0.,H*.5-(pied>0. ? pied/k : pied)),s=e+vec2(0.,H*.5-pied/pow(k,.45));
  q+=(bruit(p*.7+vec2(graine*.1,ms*.0004)).rg-.5)*.035*mou;
  float prise=atteint(q),avance=ms-prise,contour=mix(bord(q),bord(vec2(q.x,q.y))+.05*(bruit(s*1.3+.5).r-.45),tombe);
  float t=smoothstep(0.,45.,avance)*smoothstep(0.,14.,quitte(s)-ms)*smoothstep(.004,-.004,contour);
  vec3 o=vec3(0.);float a=0.;
  // la carte : sa couleur s'en va autour de la mousse, puis partout ; il en reste une feuille grise qui s'effrite
  vec2 f=q+(bruit(q*1.6+.3).rg-.5)*.03*boit*boit;vec3 c=image(f).rgb;float gris=dot(c,vec3(.3,.59,.11)),vide=max(smoothstep(-110.,10.,avance),temps(235.,390.));
  vec3 terne=(vec3(.19,.185,.17)+vec3(.55,.535,.5)*gris)*(.72+.5*bruit(q*1.7).b);c=mix(c,terne,vide);
  float fente=abs(bruit(q*1.25+graine*.05).b-.5);c*=1.-.6*smoothstep(.03,.0,fente)*temps(330.,450.);
  float trou=(bruit(q*1.1+.7).r-.5)*.9+(bruit(q*4.1).b-.5)*.5+.5,tient=smoothstep(-.01,.03,trou-1.15*temps(455.,590.)+.02);
  c*=1.-.5*smoothstep(0.,45.,ms-atteint(q-vec2(.014,.018)));                                                              // l'ombre du tapis
  pose(o,a,c,smoothstep(.004,-.004,boite(q,.07)+.02*boit*(bruit(q*2.7).b-.5))*mix(1.,tient,step(455.,ms)));
  etire=pow(k,-.55);vec2 fil=cordon(q);float corde=smoothstep(.07,.0,fil.x)*(1.-temps(360.,520.));
  vec4 m=mousse(s,t,.2*corde);
  // ce que la mousse boit circule dans les cordons, vers le pied
  float flux=pic((fract(q.x*.9+fil.y*.37+ms*.0042)-.5)/.13)*corde*temps(190.,260.)*(1.-temps(430.,500.));m.rgb+=vec3(.28,.36,.1)*flux*m.a;
  o=o*(1.-m.a)+m.rgb;a=max(a,m.a);
  a*=smoothstep(.61,.55,abs(p.x)-.5);gl_FragColor=vec4(o*a,a);
}`,xi=`${gi}
void main(){
  p=position.xz;cote=coeur.y;sort=alea;vec3 g=vec3(coeur.x,0.,coeur.z);vec2 v=g.xz-foyer();float d=length(v);
  float pris=temps(170.+d*140.,390.+d*110.),ep=(.055+.075*alea.x)*pris,t0=475.+d*50.,t=clamp((ms-t0)/(135.+45.*alea.y),0.,1.),apres=clamp((ms-t0-135.-45.*alea.y)/70.,0.,1.),use=temps(600.+70.*alea.x,880.);
  float penche=(alea.z-.5)*1.1*(t*t*(3.-2.*t)-.28*sin(apres*3.1416));
  vec3 q=vec3(position.x-g.x,position.y<-.5 ? 0. : ep+cote*.022*pris,position.z-g.z);q.xz*=1.-.07*step(t0,ms)-.12*use;
  q=tourne(normalize(vec3(alea.x-.5,0.,alea.y-.5)+1e-3),penche)*q;
  q.y=(q.y+abs(sin(penche))*.13)*(1.-.75*use)+(.34+.2*alea.w)*4.*t*(1.-t)*.55+.03*sin(apres*3.1416);
  q.xz+=g.xz+normalize(v+(alea.zw-.5)*.4+1e-3)*(.08+.16*alea.w)*t;
  q.xz+=step(400.,ms)*step(ms,t0)*.006*vec2(sin(ms*.35+alea.x*9.),cos(ms*.31+alea.y*9.));
  parti=use;pose(q);
}`,Si=`${_i}
const vec3 W=vec3(.3,.59,.11);
void main(){
  float d=length(p-foyer()),front=(ms-95.)*.0043-d-(bruit(p*.8+graine*.2).b-.5)*.55,pris=smoothstep(0.,.05,front),roche=bruit(p*1.1+.2).b*.65+bruit(p*3.1).b*.35;
  if(roche<mix(.12,.92,parti)-.12*(1.-step(.001,parti)))discard;
  vec3 c=image(p).rgb;float gris=dot(c,W),grave=dot(image(p+vec2(.009,.013)).rgb-image(p-vec2(.009,.013)).rgb,W),j=jour();
  // l'illustration reste gravée ; trois tons francs de pierre
  float ton=.3+gris*.42+(roche-.5)*1.05-grave*1.5;ton=(floor(ton*4.)+smoothstep(.35,.65,fract(ton*4.)))/4.;
  vec3 pierre=mix(vec3(.23,.215,.22),vec3(.72,.69,.64),clamp(ton,0.,1.))*mix(1.,.45+.75*max(j,0.),temps(300.,420.));
  c=mix(c,c*.45+gris*.25,smoothstep(-.22,0.,front)*.8);c=mix(c,pierre,pris);
  c=mix(c,vec3(.86,.82,.74),smoothstep(.05,.0,abs(front-.025))*step(-.02,front)*(1.-temps(330.,420.))*.8);
  float fente=1.-smoothstep(.02,.07+.05*bruit(p*2.7).b,cote);c=mix(c,vec3(.07,.06,.065),fente*temps(360.+d*60.,460.)*(1.-.6*step(480.+d*50.,ms)));
  c+=.05*step(.72,bruit(p*6.3+.1).b)*pris;
  float a=net(-boite(p,.07));gl_FragColor=vec4(c*a,a);
}`,Ci=`${gi}
void main(){
  p=position.xz;cote=coeur.y;sort=alea;vec3 g=vec3(coeur.x,0.,coeur.z);float d=length(g.xz-foyer()),t0=395.+d*165.+45.*alea.x,t=clamp((ms-t0)/(230.+60.*alea.y),0.,1.);
  float sec=temps(190.+d*150.,380.+d*120.);vec3 q=position-g;q.y+=(1.-cote)*.022*sec;q.xz*=1.-.04*sec;
  q=tourne(normalize(vec3(alea.y-.5,.2,alea.z-.5)+1e-3),(alea.w>.5 ? 1. : -1.)*(1.7*t*t+.1*sec*(alea.x-.5)))*q*(1.-.5*t*t);
  q+=vec3(g.x*(1.-.35*t*t),-1.15*t*t-.03*sin(min(1.,t*5.)*3.14),g.z*(1.-.35*t*t)+.05*t*t);
  parti=t;pose(q);
}`,wi=`${_i}
void main(){
  float d=length(p-foyer()),front=(ms-90.)*.0046-d-(bruit(p*.7+graine*.2).b-.5)*.35,pris=smoothstep(0.,.3,front),n=bruit(p*1.6+.3).b;
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11));
  vec3 terre=mix(vec3(.36,.22,.11),vec3(.87,.66,.4),clamp(gris*.8+(n-.5)*.8+.28,0.,1.));c=mix(c,terre,pris*.86);
  // les fissures courent entre les plaques et s'élargissent derrière le front
  float large=.03+.13*smoothstep(0.,.9,front),fente=(1.-smoothstep(large*.6,large,cote+(bruit(p*3.7).b-.5)*.12))*smoothstep(0.,.08,front);
  c=mix(c,vec3(.13,.07,.035),fente);c=mix(c,vec3(.98,.83,.58),smoothstep(large*1.7,large*1.1,cote)*(1.-fente)*pris*.55);
  c*=.8+.3*max(jour(),0.);c*=1.-.8*parti;
  float a=net(-boite(p,.07))*(1.-smoothstep(.72,1.,parti));gl_FragColor=vec4(c*a,a);
}`,Ti=`
void main(){
  float d=length(p-foyer()),ferme=temps(650.,870.),n=(bruit(p*.9+graine*.1).b-.5),b=-boite(p,.12)+n*.1-ferme*ferme*.62-.015,ouvert=smoothstep(0.,.12,(ms-405.)*.0061-d+n*.3);
  float a=smoothstep(-.004,.004,b)*ouvert;b+=(bruit(p*2.3).b-.5)*.03;
  vec3 c=vec3(.55,.36,.19);c=mix(c,vec3(.34,.21,.115),smoothstep(.026,.032,b));c=mix(c,vec3(.19,.115,.07),smoothstep(.062,.07,b));c=mix(c,vec3(.065,.042,.035),smoothstep(.105,.12,b));
  gl_FragColor=vec4(c*a,a);
}`,Ei=[[-.2,.17],[.16,-.05]],Di=[[-.37,.33],[.04,.14],[.36,.3]],Oi=`float vent(){return mod(floor(graine),2.)<1. ? 1. : -1.;}
vec2 ligne(int k){return k==0 ? vec2(${Ei[0]}) : k==1 ? vec2(${Ei[1]}) : k==2 ? vec2(${Di[0]}) : k==3 ? vec2(${Di[1]}) : vec2(${Di[2]});}
float heure(float k){return 115.+k*58.+10.*step(1.5,k);}
float fendu(float k){return temps(heure(k)+55.,heure(k)+130.);}
// 0 sur la carte, 1 là où la file (en bas) ou le score (en haut, plus proche) doit rester dégagé
float sortie(float z,float y){return sens>0. ? smoothstep(H*.5+.02,H*.5+.42,z) : smoothstep(H*.5-.55,H*.5-.02,y*.6-z);}`,ki=`${gi}
${Oi}
void main(){
  p=position.xz;float n=floor(coeur.y/4.+.01),k=coeur.y-4.*n,s=vent();vec3 g=vec3(coeur.x,0.,coeur.z);
  float gauche=n<.5 ? 0. : fendu(n-1.),droite=n>1.5 ? 0. : fendu(n),dessus=k<.5 ? 0. : fendu(k+1.),dessous=k>2.5 ? 0. : fendu(k+2.),libre=max(max(gauche,droite),max(dessus,dessous));
  sort=vec4(max(gauche,droite),max(dessus,dessous),alea.zw);
  float hasard1=fract(alea.x*7.3+k*.37),loin=coeur.z*sens,t0=450.-loin*75.+55.*alea.x,t=clamp((ms-t0)/(330.-40.*alea.x),0.,1.),e=t*(.35+.65*t),bat=min(1.,t*5.)*(1.-.4*t);
  vec3 q=position-g;q.y+=sin(p.y*7.*sens-ms*.034+n*2.)*.012*sort.x+sin(q.z*8.*sens-ms*.034+alea.x*6.)*(.012*sort.y+.075*bat);
  q=tourne(normalize(vec3(1.,.6*(hasard1-.5),.4*(alea.y-.5))),sens*(5.*t*t*(.5+alea.y)+.5*bat))*q*(1.-.45*t*t);
  q+=g+vec3((coeur.x*1.1+.45*(hasard1-.5))*e,.05*libre+(.14+.22*alea.y)*sin(min(1.,t*1.15)*2.7),(dessus-dessous)*.018+sens*(1.25+.5*alea.x)*e);
  q.x+=(gauche-droite)*.042+s*.012*(dessus-dessous);cote=libre;parti=max(t,min(1.,t*9.)*sortie(q.z,q.y));pose(q);
}`,Ai=`${_i}
void main(){
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11)),bat=min(1.,parti*5.),v=min(sort.w,1.-sort.w),u=min(sort.z,1.-sort.z);
  c=mix(c,mix(vec3(.3,.42,.6),vec3(.93,.98,1.),gris*1.2),.12*cote+.3*bat);c*=mix(1.,.62+.6*max(jour(),0.),bat);
  float coupe=max(smoothstep(.055,.02,v)*sort.y,smoothstep(.06,.022,u)*sort.x);c=mix(c,vec3(.93,.99,1.),coupe*.9);
  float a=net(-boite(p,.07))*(1.-smoothstep(.7,1.,parti));gl_FragColor=vec4(c*a,a);
}`,ji=`
${Oi}
void main(){
  float s=vent(),a=0.,coeur=0.;
  for(int k=0;k<5;k++){
    bool longue=k<2;vec2 l=ligne(k);float h=heure(float(k)),t=(ms-h)/(longue ? 145. : 125.),x=longue ? p.y*sens : p.x*s,w=(longue ? p.x-l.x-l.y*p.y : p.y-l.x-l.y*p.x)/sqrt(1.+l.y*l.y),tete=longue ? mix(-1.1,2.2,t) : mix(-1.,1.75,t),q=(tete-x)/(longue ? 1.25 : .95);
    if(q>0. && q<1. && t<1.35){float large=.042*pow(sin(3.1416*pow(q,.55)),1.2),e=abs(w+.05*(q-.35)*(q-.35)*2.-.012)-large;a=max(a,smoothstep(.006,-.004,e)*(1.-.75*q));coeur=max(coeur,smoothstep(.004,-.004,e+large*.55)*(1.-q));}
  }
  // le vent qui emporte : quelques longs traits courbes
  for(int k=0;k<6;k++){
    float n=float(k),r=hasard(vec2(n,4.)),t=(ms-430.-40.*mod(n*3.,7.))/(230.+60.*r),x=p.y*sens,y=((n-2.5)*.19+.08*(r-.5))*(1.+.45*(x+H*.5))+.035*sin(x*4.+r*6.),q=(mix(-1.1,2.1,t)-x)/(.65+.4*r);
    if(q>0. && q<1.)a=max(a,smoothstep(.004,-.002,abs(p.x-y)-.0105*sin(3.1416*q))*.62);
  }
  a*=smoothstep(1.1,.85,abs(p.x))*smoothstep(H*.5+.24,H*.5+.06,abs(p.y))*(sens<0. ? smoothstep(H*.5+.13,H*.5-.02,-p.y) : 1.);vec3 c=mix(vec3(.62,.84,.97),vec3(1.),coeur);gl_FragColor=vec4(c*a,a);
}`,Mi=`
float matiere(vec2 q){
  float D=1.;vec2 c=floor(q/.185);
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
    vec2 k=c+vec2(i,j),m=(k+.5+.5*(vec2(hasard(k),hasard(k+7.))-.5))*.185,v=q-m;float h=hasard(k+3.);
    float g=clamp((ms-90.-length(m-foyer())*130.-170.*h)/(400.+110.*hasard(k+5.)),0.,1.)*7.;if(g<=0.)continue;
    g=(floor(g)+smoothstep(0.,.4,fract(g)))/7.;                                      // une bouchée après l'autre
    float an=atan(v.y,v.x),r=(.02+.15*g*g)*(1.+.17*abs(sin(an*(2.+floor(h*2.))+h*20.)));D=min(D,length(v)-r);
  }
  return D+(bruit(q*3.1).b-.5)*.022;
}
void main(){
  float D=matiere(p),dedans=smoothstep(.006,-.006,boite(p,.07)),a=smoothstep(-.004,.004,D)*dedans;
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11)),use=temps(200.,560.);
  c=mix(c,mix(vec3(.2,.21,.07),vec3(.83,.85,.5),gris*1.2),smoothstep(.07,.01,D)*.65+.3*use);
  c=mix(c,vec3(.11,.1,.035),smoothstep(.026,.012,D)*.8);c=mix(c,vec3(.93,.93,.66),smoothstep(.012,.005,D));   // le bord rongé, clair et fibreux
  float fond=smoothstep(.0,-.02,D)*smoothstep(-.028,-.012,D)*dedans*.4*(1.-temps(520.,680.));                     // l'épaisseur de la carte, vue dans le trou
  gl_FragColor=vec4(c*a+vec3(.06,.055,.02)*fond*(1.-a),max(a,fond));
}`,Ni=`
float coulure(float x){float m=.04*bruit(vec2(x*.4+graine*.2,.3)).r;for(int i=0;i<7;i++){float n=float(i),u=(x+.45-n*.15-.06*(hasard(vec2(n,1.))-.5))/(.05+.06*hasard(vec2(n,2.))),h0=hasard(vec2(n,3.)),h=.03+.2*h0*h0;m=max(m,h*(1.-u*u));}return m;}
void main(){
  float s=ms*.001,haut=-H*.5,mou=temps(230.,620.),ronge=temps(400.,850.);
  float front=(ms-85.)*.0044-length(p-foyer())-(bruit(p*.8+graine*.2).r-.5)*.5,pris=smoothstep(0.,.07,front);
  float col=coulure(p.x)*4.,coule=mou*mou*col*.25*(1.+.25*ronge),y=(p.y-haut)/H;
  vec2 q=vec2(p.x+(bruit(vec2(p.x*.45+.2,p.y*.4-s*.25)).r-.5)*.2*mou*smoothstep(1.1,.5,y),haut+(p.y-haut)/(1.+coule));
  // l'acide mange d'abord le haut, puis descend
  float E=y*.92+(bruit(vec2(p.x*.75+graine*.13,p.y*.45)).r-.5)*.95-.14*col-mix(-.62,1.62,ronge);
  // les cloques gonflent, crèvent et laissent un trou
  float rond=0.,reflet=0.;vec2 c0=floor(p/.2),lentille=vec2(0.);
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
    vec2 k=c0+vec2(i,j),m=(k+.5+.6*(vec2(hasard(k),hasard(k+7.))-.5))*.2,v=p-m;float h=hasard(k+3.),t=(ms-190.-length(m-foyer())*120.-230.*h)/(170.+90.*hasard(k+5.));
    if(h>.86 || t<=0. || boite(m,.07)>-.03)continue;
    float R=.045+.05*hasard(k+9.),l=length(v);
    if(t<1.){float r=R*(1.-pow(1.-t,2.));if(l<r){lentille=-v*.55*(1.-l*l/(r*r));rond=max(rond,smoothstep(r*.72,r*.98,l));reflet=max(reflet,smoothstep(.34*r,.2*r,length(v-vec2(-.35,-.38)*r)));}}
    else E=min(E,(l-R*min(1.5,.75+(t-1.)*.6))*2.2);
  }
  q+=lentille;float bord=-boite(q,.07+.1*mou),F=min(bord*3.,E),a=smoothstep(-.012,.012,F);
  vec3 c=image(clamp(q,vec2(-.48,-H*.485),vec2(.48,H*.485))).rgb;float gris=dot(c,vec3(.3,.59,.11));
  vec3 fiel=mix(vec3(.2,.07,.29),vec3(.82,.5,.95),clamp(gris*1.25+.1,0.,1.));c=mix(c,fiel,pris*(.5+.32*mou));
  float marbre=abs(bruit(q*vec2(.9,.5)+vec2(.1,-s*.35)).r-.5);c=mix(c,vec3(.63,.86,.24),smoothstep(.045,.012,marbre)*pris*mou*.7);
  c=mix(c,vec3(.76,.95,.3),smoothstep(.035,.01,abs(front-.02))*(1.-temps(330.,420.)));
  c=mix(c,vec3(.15,.04,.22),smoothstep(.2,.07,F)*mou*.8);c=mix(c,vec3(.78,.97,.36),smoothstep(.05,.02,E)*step(.001,ronge));
  c=mix(c,vec3(.93,.76,1.),smoothstep(.1,.06,bord*3.)*smoothstep(.02,.05,bord*3.)*mou*.7);
  c=mix(c,vec3(.9,.72,1.),rond*.75);c=mix(c,vec3(1.),reflet*.9);
  a*=1.-temps(820.,880.);gl_FragColor=vec4(c*a,a);
}`,Pi=`vec2 poing(){return vec2(0.,-sens*.06);}`,Fi=`${gi}
${Pi}
void main(){
  p=position.xz;cote=coeur.y;sort=alea;vec3 g=vec3(coeur.x,0.,coeur.z);
  float r=length(p),coup=temps(85.,125.),onde=exp(-max(ms-125.,0.)*.0085)*sin((ms-125.)*.045)*step(125.,ms),serre=temps(330.,472.),k=coup*(.72+.5*onde)+.45*serre*serre,hz=fract(alea.x*7.3+alea.y*3.1),hw=fract(alea.y*9.7+alea.x*2.3);
  vec3 q=vec3(position.x*(1.-.1*k*r),.0,position.z*(1.-.1*k*r));
  q.y=k*(.42*r*r+position.y*.15*smoothstep(.05,.45,r));                                 // position.y : le pli, une arête sur deux
  q.xz+=serre*.007*vec2(sin(ms*.42+alea.x*8.),cos(ms*.37));
  float t=clamp((ms-474.-26.*alea.x)/(340.+40.*alea.y),0.,1.),f=1.-pow(1.-t,4.);vec3 m=vec3(g.x,k*.42*dot(g.xz,g.xz),g.z);
  vec2 dir=normalize(g.xz+(vec2(hz,hw)-.5)*.12+1e-3);
  q=tourne(normalize(vec3(-dir.y,.25*(alea.x-.5),dir.x)),-f*(2.2+3.4*alea.y))*(q-m)*(1.-.75*t*t*t)+m;
  q+=vec3(dir.x,0.,dir.y)*f*(.34+.4*hz)+vec3(0.,f*(.45+.5*hw)-.5*t*t,0.);
  parti=t;pose(q);
}`,Ii=`${_i}
void main(){
  float r=length(p),coup=temps(85.,125.),serre=temps(330.,472.),va=(ms-95.)*.0052,u=sort.z,v=sort.w,bord=min(min(u,1.-u)*r*.55,(cote>.5 ? 1.-v : min(v,1.-v))*.26)+(bruit(p*3.9).b-.5)*.008;
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11)),j=jour();
  c*=mix(1.,.55+1.05*max(j,0.),coup);c+=vec3(.2,.17,.24)*smoothstep(.7,.98,j)*coup;                                                    // les plis prennent la lumière
  c=mix(c,vec3(.34,.13,.09)*(.6+gris),coup*smoothstep(.42,.05,r)*.55);
  float raye=smoothstep(va,va-.2,r),fente=(1.-smoothstep(.002,.005+.005*serre,bord))*(1.-.7*step(.001,parti));
  c=mix(c,vec3(.05,.03,.04),fente*raye);c=mix(c,vec3(.98,.85,.7),(1.-fente)*(1.-smoothstep(.006,.014+.006*serre,bord))*raye*(.3+.4*serre));
  float a=net(-boite(p,.07))*(1.-smoothstep(.75,1.,parti));gl_FragColor=vec4(c*a,a);
}`,Li=`
${Pi}
float etoile(vec2 v,float t,float R,float n){float o=length(v),e=abs(fract(atan(v.y,v.x)*n/6.2832+hasard(vec2(n,1.)))-.5)*2.;return (R*(.3+.7*e*e*(.6+.8*bruit(vec2(atan(v.y,v.x)*.4,n*.1)).b))*t-o);}
void main(){
  vec2 v=p-poing();float o=length(v),a=0.;vec3 c=vec3(0.);
  float t1=temps(55.,88.)*(1.-temps(105.,215.)),e1=etoile(v,t1,.52,11.),t2=temps(462.,482.)*(1.-temps(492.,600.)),e2=etoile(v,t2,.8,15.),e=max(e1,e2);
  a=smoothstep(-.004,.004,e);c=mix(vec3(.93,.33,.12),vec3(1.,.72,.3),smoothstep(.03,.036,e));c=mix(c,vec3(1.,.97,.88),smoothstep(.085,.091,e));
  // l'onde de chaque choc
  for(int i=0;i<2;i++){float t=i==0 ? temps(88.,330.) : temps(478.,690.),R=(i==0 ? .95 : 1.1)*(1.-pow(1.-t,2.2)),l=.05*(1.-t)*(1.-t)*step(.001,t)*(.7+.6*bruit(v/max(o,.01)*.2+.3).r),w=smoothstep(.004,-.004,abs(o-R)-l)*step(.001,l);c=mix(c,vec3(1.,.82,.6),w*(1.-a));a=max(a,w*.9);}
  a*=smoothstep(1.1,.95,abs(p.x))*smoothstep(H*.5+.6,H*.5+.45,abs(p.y));gl_FragColor=vec4(c*a,a);
}`,Ri=`
#ifdef PLANTE
${vi}
#endif
attribute vec4 alea;uniform float pixels;varying float age;varying vec4 a;
void main(){
  a=alea;vec2 o=(fract(alea.xy*vec2(7.31,5.17)+graine*.3)-.5)*vec2(.94,H*.95),v=o-foyer();vec3 q=vec3(o.x,.03,o.y);float taille=.02;age=-1.;
#ifdef PLANTE
  // le vent emporte les touffes là où il vient de les arracher, et les spores avec elles
  float ne=quitte(o),s=vent();
  if(alea.w<.3){age=(ms-ne)/min(876.-ne,165.+95.*alea.x);float e=age*(.35+.65*age);
    q+=vec3(s*(.75+.75*alea.y)*e,.03+(sens<0. ? .1 : .3)*alea.x*sin(clamp(age,0.,1.)*2.6),-(.06+.34*alea.z)*age*(sens<0. ? .4 : 1.)+.07*sin(age*6.+alea.x*9.)*age);taille=2.24*(.085+.045*alea.z);}
  else {ne+=70.*alea.z-15.;age=(ms-ne)/min(878.-ne,170.+120.*alea.x);float w=(alea.w-.3)/.7;
    q+=vec3(s*(.25+.85*alea.x)*age*(.5+.5*age)+.035*sin(age*6.+w*9.),.03+(.12+.5*alea.y)*age*(sens<0. ? .5 : 1.),-(.06+.4*w)*age);taille=(.011+.02*w*w)*smoothstep(0.,.12,age);}
  if(sens<0.)taille*=smoothstep(-H*.5-.04,-H*.5+.14,q.z-q.y*.6);
#endif
#ifdef ROCHE
  float t0=alea.w<.45 ? 478.+length(v)*50. : 600.+130.*alea.z;age=(ms-t0)/(170.+110.*alea.x);float s=min(1.,age*1.5),h=age*1.5;
  q+=vec3(v.x*.3*s,max(0.,(.5+.6*alea.y)*h*(1.-h))*1.1,v.y*.3*s);taille=(.022+.04*alea.w*alea.y)*smoothstep(1.,.8,age);
#endif
#ifdef SOL
  age=(ms-430.-length(v)*150.-90.*alea.z)/(alea.w<.5 ? 300. : 200.+110.*alea.x);float s=1.-(1.-age)*(1.-age);
  if(alea.w<.5){q+=vec3(o.x*.45*s,.06+.2*s*(.5+alea.y),o.y*.3*s);taille=(.13+.17*alea.x)*(.45+.75*s);}
  else {q+=vec3(o.x*.7*s,(.4+.8*alea.y)*2.2*age*(1.-age)*.8,o.y*.5*s);taille=.013+.02*alea.x;}
#endif
#ifdef VOL
  age=(ms-440.+o.y*sens*70.-90.*alea.z)/(230.+120.*alea.x);
  q+=vec3((o.x*.9+.3*(alea.y-.5))*age+.05*sin(age*9.+alea.x*9.),.08+.25*alea.w*sin(age*3.),sens*(.7+.7*alea.y)*age*(.4+.6*age));taille=(.022+.034*alea.w)*(1.-.4*age)*(sens>0. ? smoothstep(H*.5+.4,H*.5+.15,q.z) : smoothstep(H*.5+.1,H*.5-.2,q.y*.5-q.z));
#endif
#ifdef INSECTE
  if(alea.w<.42){                                                                       // l'essaim : il marche par à-coups, puis s'envole
    float ne=70.+190.*alea.z;age=(ms-ne)/(670.-110.*alea.x);float pas=floor(ms/75.+alea.x*5.),f=smoothstep(.15,.85,fract(ms/75.+alea.x*5.)),n1=alea.y*6.28+pas*.9,n2=n1+.9,part=smoothstep(.72,1.,age);
    q.xz=o*.92+mix(vec2(cos(n1),sin(n1*1.3)),vec2(cos(n2),sin(n2*1.3)),f)*.09;q.y=.03+.5*part;q.xz+=normalize(o+.01)*.4*part;taille=.08+.03*alea.y;
  } else {age=(ms-180.-430.*alea.z)/(150.+90.*alea.x);q+=vec3((alea.y-.5)*.2*age,.16*age*(1.-age)*4.*alea.x,.1*age);taille=.012+.016*alea.y;}
#endif
#ifdef POISON
  age=(ms-250.-470.*alea.z)/(170.+120.*alea.x);q.z+=.1*temps(400.,850.);
  q+=vec3(.03*sin(age*6.+alea.x*9.),.1+.45*age*alea.y,-.12*age);taille=(.03+.05*alea.w*alea.w)*(.4+.75*min(1.,age*1.4));
#endif
#ifdef COMBAT
  bool fin=alea.w>.3;age=(ms-(fin ? 478. : 90.)-12.*alea.z)/(fin ? 170.+150.*alea.x : 130.+70.*alea.x);float s=1.-pow(1.-clamp(age,0.,1.),3.);vec2 d=normalize(o+.01);
  q=vec3(d.x,.05,d.y)*(.12+(fin ? .95 : .5)*(.45+.55*alea.y)*s);q.y=.08+.4*alea.x*s-.3*age*age;taille=(.022+.034*alea.y)*(1.-.75*age);
#endif
  vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=age<0. || age>1. ? vec4(2.,2.,2.,1.) : projectionMatrix*m;
  gl_PointSize=taille*pixels*length(modelMatrix[0].xyz)/gl_Position.w;
}`,zi=`
uniform float ms;varying float age;varying vec4 a;
#ifdef PLANTE
uniform float graine;
${yi}
#endif
void main(){
  vec2 q=gl_PointCoord*2.-1.;float t=a.x*6.283+age*(a.y-.5)*9.,fin=smoothstep(1.,.75,age);vec3 c;float f;
#ifdef INSECTE
  t=a.y*6.28+floor(ms/75.+a.x*5.)*.9;
#endif
  vec2 r=vec2(q.x*cos(t)-q.y*sin(t),q.x*sin(t)+q.y*cos(t));
#ifdef PLANTE
  if(a.w<.3){                                                                            // une touffe du tapis, qui tournoie
    float s=mod(floor(graine),2.)<1. ? 1. : -1.,T=.085+.045*a.z,A=0.;vec3 O=vec3(0.);vec2 v=q*1.12*T;v.y/=.76+.24*cos(age*(4.+4.*a.x));
    touffe(O,A,v,-1.57+(fract(a.x*7.3)-.5)*1.2+s*(.5+(1.+3.5*a.y)*age),T,.34*(a.y-.45)+.1*age);A*=smoothstep(1.,.72,age);gl_FragColor=vec4(O*A,A);return;}
  float l=length(q);f=.85-l;c=a.z<.35 ? vec3(.3,.46,.14) : a.z<.7 ? vec3(.55,.68,.27) : vec3(.84,.86,.56);c=mix(c,vec3(.9,.86,.62),.35*age)*(1.1-.35*l);
#endif
#ifdef ROCHE
  f=.78-max(abs(r.x)*(1.+.3*a.z),abs(r.y))-.3*abs(r.x+r.y)*a.y;c=mix(vec3(.3,.285,.28),vec3(.66,.63,.58),step(r.x*.6,-r.y));
#endif
#ifdef SOL
  if(a.w<.5){float l=length(q),b=.62+.2*abs(sin(atan(q.y,q.x)*2.5+a.x*9.))+.07*abs(sin(atan(q.y,q.x)*4.+a.z*9.));f=b-l;c=mix(vec3(.55,.39,.23),vec3(.82,.64,.42),smoothstep(.02,.06,b-.17-length(q-vec2(-.12,-.16))));fin=.8*smoothstep(1.,.35,age);}
  else {f=.75-max(abs(r.x),abs(r.y));c=vec3(.74,.54,.31);}
#endif
#ifdef VOL
  f=.55-abs(r.x)*.6-abs(r.y)*1.7;c=mix(vec3(.6,.78,.93),vec3(.97,1.,1.),step(0.,r.y));
#endif
#ifdef INSECTE
  if(a.w<.42){
    // une carapace, sa tête et ses pattes ; en vol, deux ailes
    float corps=1.-length(r*vec2(1.75,2.5)),tete=.2-length(r-vec2(.6,0.)),patte=.05-abs(fract(r.x*2.6+.5)-.5)*.3+.02;patte=min(patte,min(.66-abs(r.y),.42-abs(r.x)));
    float aile=smoothstep(.72,.8,age)*(1.-length((vec2(r.x+.15,abs(r.y)-.45))*vec2(1.9,2.6)));f=max(max(corps*.5,tete),max(patte,aile*.4));
    c=mix(vec3(.12,.13,.03),vec3(.55,.72,.12),smoothstep(.1,.18,corps));c=mix(c,vec3(.12,.13,.03),smoothstep(.06,.03,abs(r.y))*step(0.,corps));if(corps<0. && aile>0.)c=vec3(.85,.93,.65);fin=smoothstep(0.,.05,age)*smoothstep(1.,.92,age);
  } else {f=.7-max(abs(r.x)*1.2,abs(r.y))-.2*abs(r.x-r.y);c=mix(vec3(.8,.8,.5),vec3(.36,.37,.16),step(.0,r.x));}
#endif
#ifdef POISON
  float l=length(q);c=vec3(.85,.62,.98);float plein=smoothstep(.72,.66,l),re=smoothstep(.2,.12,length(q-vec2(-.32,-.34)));f=.92-l;c=mix(c,vec3(.42,.16,.56),plein);c=mix(c,vec3(1.),re);fin=smoothstep(1.,.93,age)*mix(1.,.55,plein*(1.-re));
#endif
#ifdef COMBAT
  f=.62-abs(r.x)*.55-abs(r.y)*2.1;c=mix(vec3(1.,.93,.78),vec3(.95,.42,.14),smoothstep(.1,.7,age));
#endif
  float o=clamp(f/max(fwidth(f),1e-3)+.5,0.,1.)*fin;gl_FragColor=vec4(c*o,o);
}`,Bi=(e,t,...n)=>({nom:e,vols:t,vol:Ri,grain:zi,couches:n}),Vi={Grass:Bi(`PLANTE`,275,{forme:`plan`,fragment:bi,ordre:-1}),Rock:Bi(`ROCHE`,60,{forme:`blocs`,vertex:xi,fragment:Si,ordre:-1,relief:!0}),Ground:Bi(`SOL`,80,{forme:`plan`,fragment:Ti,ordre:-2,y:-.004},{forme:`mottes`,vertex:Ci,fragment:wi,ordre:-1,relief:!0}),Flying:Bi(`VOL`,30,{forme:`bandes`,vertex:ki,fragment:Ai,ordre:-1,relief:!0},{forme:`plan`,fragment:ji,ordre:2,y:.06}),Bug:Bi(`INSECTE`,64,{forme:`plan`,fragment:Mi,ordre:-1}),Poison:Bi(`POISON`,34,{forme:`plan`,fragment:Ni,ordre:-1}),Fighting:Bi(`COMBAT`,46,{forme:`tole`,vertex:Fi,fragment:Ii,ordre:-1,relief:!0},{forme:`plan`,fragment:Li,ordre:2,y:.05})};function Hi(e){let t=new o,n=(t,n)=>new y(e.flatMap(e=>e.slice(t,n)),n-t);return t.setAttribute(`position`,n(0,3)).setAttribute(`coeur`,n(3,6)).setAttribute(`alea`,n(6,10))}function Ui(e,t,n,r){let i=Array.from({length:e*t},(r,i)=>[(i%e+.5+($(i+n)-.5)*.8)/e,(Math.floor(i/e)+.5+($(i+n+50)-.5)*.8)/t*Y]);return Hi(i.flatMap((e,t)=>{let a=St(e,i),o=a.reduce((e,t)=>e+t[0],0)/a.length-.5,s=a.reduce((e,t)=>e+t[1],0)/a.length-Y/2,c=[1,2,3,4].map(e=>$(t+n+e*100)),l=(e,t)=>[e[0]-.5,t,e[1]-Y/2,o,0,s,...c];return a.flatMap((e,t)=>{let n=a[(t+1)%a.length];return[l(e,0),[o,0,s,o,1,s,...c],l(n,0),...r?[l(e,0),l(n,0),l(e,-1),l(n,0),l(n,-1),l(e,-1)]:[]]})}))}var Wi=(e,t,n)=>Array.from({length:e*t},(r,i)=>{let a=i%e,o=Math.floor(i/e),s=(r,i)=>n((a+r)/e,(o+i)/t);return[s(0,0),s(0,1),s(1,0),s(1,0),s(0,1),s(1,1)]}).flat();function Gi(){let e=e=>e<0?[-.5,0]:e>1?[.5,0]:Ei[e],t=e=>e<0?[-Y/2,0]:e>2?[Y/2,0]:Di[e],n=(n,r)=>{let[i,a]=e(n),[o,s]=t(r),c=(i+a*o)/(1-a*s);return[c,o+s*c]};return Hi([0,1,2].flatMap(e=>[0,1,2,3].flatMap(t=>{let[r,i,a,o]=[n(e-1,t-1),n(e,t-1),n(e-1,t),n(e,t)],s=(e,t,n)=>(r[e]*(1-t)+i[e]*t)*(1-n)+(a[e]*(1-t)+o[e]*t)*n,c=[$(t*3+e+500),$(t*3+e+600)];return Wi(4,4,(n,r)=>[s(0,n,r),0,s(1,n,r),s(0,.5,.5),t+4*e,s(1,.5,.5),...c,n,r])})))}function Ki(){let e=Math.atan2(Y/2,.5),t=[0,e*.55,e,e+.22*Math.PI*.6,Math.PI/2+.04,Math.PI-e-.2,Math.PI-e,Math.PI+.1,Math.PI+e,1.5*Math.PI-.1,2*Math.PI-e,2*Math.PI-e*.5],n=e=>Math.min(.5/Math.max(1e-6,Math.abs(Math.cos(e))),Y/2/Math.max(1e-6,Math.abs(Math.sin(e)))),r=(e,t)=>e<1?0:e>2?1:(e===1?.3:.64)+($(t%12+e*20)-.5)*.16;return Hi(t.flatMap((e,i)=>[0,1,2].flatMap(a=>{let o=i===11?2*Math.PI:t[i+1],s=[$(i*3+a+90),$(i*3+a+180)],c=(t,s)=>{let c=e+(o-e)*t,l=r(a,i)*(1-t)+r(a,i+1)*t,u=(l+(r(a+1,i)*(1-t)+r(a+1,i+1)*t-l)*s)*n(c);return[Math.cos(c)*u,Math.sin(c)*u]},[l,u]=c(.5,.5);return Wi(2,2,(e,t)=>{let[n,r]=c(e,t);return[n,(i%2?1:-1)*(1-2*e),r,l,+!a,u,...s,e,t]})})))}var qi={blocs:()=>Ui(3,4,11,!0),mottes:()=>Ui(4,6,23,!1),bandes:Gi,tole:Ki},Ji=`float score(float z){return sens<0. ? smoothstep(H*.5+.16,H*.5+.02,-z) : 1.;}`,Yi=`gl_Position.z=gl_Position.w*.998+gl_Position.z*.001;`,Xi=`${gi}
void main(){
  p=position.xz;sort=alea;float r=length(p),l=temps(90.,330.),leve=l*l*(3.-2.*l),tord=temps(220.,540.),imp=temps(515.,700.),garde=1.-pow(imp,1.15+2.4*r);
  vec3 q=position;float an=tord*tord*.75*(1.-r)*sin(ms*.0115)+imp*imp*3.6*(1.15-r);
  q.xz+=tord*(1.-r*.4)*vec2(.05*sin(p.y*7.+ms*.017)+.02*sin(p.y*15.-ms*.02),.045*sin(p.x*8.-ms*.015));
  q.xz=mat2(cos(an),sin(an),-sin(an),cos(an))*q.xz*garde;q.y=.075*tord*sin(r*9.-ms*.021)*garde;
  q=tourne(normalize(vec3(1.,0.,.35)),.16*sin(ms*.0085)*leve*garde)*q;
  q.y+=leve*(sens>0. ? .36 : .2)+.02*sin(ms*.012)*leve;q.z+=sens<0. ? .12*leve : 0.;
  cote=tord;parti=imp;pose(q);${Yi}
}`,Zi=`${_i}
void main(){
  float d=length(p-foyer()),pris=smoothstep(0.,.1,(ms-80.)*.0056-d),e=.014*cote*(1.+sin(p.y*6.+ms*.012));
  vec3 c=vec3(image(p+vec2(e,0.)).r,image(p).g,image(p-vec2(e,0.)).b);float gris=dot(c,vec3(.3,.59,.11));
  c=mix(c,vec3(.2,.04,.3)+gris*vec3(.95,.5,.95),.42*pris+.3*parti);c*=mix(1.,.72+.45*max(jour(),0.),cote);
  // le quadrillage de l'attaque, tracé sur la carte : il rend la torsion lisible
  vec2 g=abs(fract(p*vec2(6.,6.)+.5)-.5)/6.;float ligne=smoothstep(.0085,.0045,min(g.x,g.y));c=mix(c,vec3(1.,.36,.86),ligne*pris*.8);
  c=mix(c,vec3(1.,.5,.92),smoothstep(.035,.02,-boite(p,.07))*pris);c=mix(c,vec3(1.,.9,1.),parti*parti*parti);
  float a=net(-boite(p,.07));gl_FragColor=vec4(c*a,a);
}`,Qi=`
${Ji}
void main(){
  float leve=temps(90.,330.),imp=temps(515.,700.),l=length(p),a=0.;vec3 c=vec3(0.);vec2 v=p/(1.-.95*imp*imp);
  a=.6*smoothstep(.1,-.22,boite(v,.07))*leve*(1.-imp);
  // des anneaux se resserrent sous elle ; après l'aspiration, un seul repart
  for(int k=0;k<4;k++){float n=float(k),t=temps(120.+105.*n,400.+100.*n),R=mix(1.02,.06,t*t),w=.022*sin(3.1416*t),s=smoothstep(.004,-.004,abs(l-R)-w);c=mix(c,mix(vec3(.62,.1,.72),vec3(1.,.55,.95),smoothstep(.0,-.004,abs(l-R)-w*.45)),s);a=max(a,s*.95);}
  float t=temps(692.,860.),R=.62*(1.-pow(1.-t,2.5)),w=.04*(1.-t)*(1.-t)*step(.001,t),s=smoothstep(.004,-.004,abs(l-R)-w)*step(.001,w);c=mix(c,vec3(1.,.72,.97),s);a=max(a,s);
  a*=smoothstep(1.1,.95,abs(p.x))*smoothstep(H*.5+.3,H*.5+.1,abs(p.y))*score(p.y);gl_FragColor=vec4(c*a,a);
}`,$i=`
${Ji}
float brume(vec2 q){return bruit(q*.32+vec2(graine*.17,ms*.00006)).r;}
vec2 remous(vec2 q){const float e=.04;return vec2(brume(q+vec2(0.,e))-brume(q-vec2(0.,e)),brume(q-vec2(e,0.))-brume(q+vec2(e,0.)))/(2.*e);}
void main(){
  float fuit=temps(270.,870.),use=temps(330.,865.),monte=sens>0. ? .5 : .16;fuit=fuit*fuit*(1.6-.6*fuit);vec2 q=p;
  for(int i=0;i<6;i++)q-=(remous(q)*.34+vec2(0.,-monte*(.4+1.2*bruit(vec2(q.x*.7+graine*.1,.3)).r)))*fuit/6.;
  float front=(ms-75.)*.0045-length(p-foyer())-(bruit(p*.7).r-.5)*.3,pris=smoothstep(0.,.35,front);
  q.x+=.022*sin(q.y*8.-ms*.013)*pris;
  float corps=smoothstep(.006,-.006,boite(q,.07)),D=bruit(q*vec2(1.15,.4)+graine*.21).r*.7+bruit(q*vec2(2.6,1.1)).b*.3,seuil=mix(-.05,.86,use),reste=smoothstep(seuil-.015,seuil+.09,D);
  vec2 autre=q+vec2(.055*sin(ms*.0085),-.03)*pris;vec3 c=image(q).rgb,c2=image(autre).rgb;float gris=dot(c,vec3(.3,.59,.11)),gris2=dot(c2,vec3(.3,.59,.11))*step(boite(autre,.07),0.);
  c=mix(c,vec3(.13,.07,.33)+max(gris,gris2*.75)*vec3(.72,.62,1.05),pris*.9);
  float filet=smoothstep(seuil+.14,seuil+.05,D)*step(.001,use),bord=smoothstep(.035,.012,-boite(q,.07));c=mix(c,vec3(.72,.55,1.),filet*.85);c=mix(c,vec3(.62,.5,1.),bord*pris*.8);
  float a=corps*reste*mix(1.,.5+.35*max(filet,bord),pris*temps(130.,380.))*(1.-temps(800.,875.));
  a*=smoothstep(1.1,.9,abs(p.x))*smoothstep(H*.5+.6,H*.5+.4,abs(p.y))*score(p.y);gl_FragColor=vec4(c*a,a);
}`,ea=`
${Ji}
const vec2 AXE=vec2(-.45,.893);
float trace(int k,float u){return (float(k)-1.)*.235+.05*u-.09*u*u+.03;}
// la largeur de la plaie k à la hauteur u : la griffe descend, puis la plaie s'ouvre
float plaie(int k,float u,float jaillit){
  float n=float(k),L=(k==1 ? .66 : .55)+.75*jaillit,tete=mix(-L,L,temps(70.+42.*n,150.+42.*n)),e=clamp((u+L)/(2.*L),0.,1.),ouvre=.022+.026*temps(170.,440.)+.006*sin(ms*.03+n)*step(180.,ms);
  return step(u,tete)*step(abs(u),L)*(ouvre*pow(4.*e*(1.-e),.75)+jaillit*jaillit*.085);
}
void main(){
  float j=temps(452.,650.),jaillit=j*(2.-j),fin=temps(610.,865.),a=0.;vec2 T=vec2(AXE.y,-AXE.x);vec3 c=vec3(0.);
  float u=dot(p,AXE),s=dot(p,T),flot=bruit(vec2(s*1.1+graine*.1,u*.33-ms*.0011)).r-.5,flot2=bruit(vec2(s*2.4,u*.6-ms*.0019)).b-.5;
  // l'énergie, sous les lambeaux : trois tons francs, comme sur la dalle
  float E=-1.;for(int k=0;k<3;k++){float w=plaie(k,u,jaillit);if(w>0.)E=max(E,w-abs(s-trace(k,u)-(float(k)-1.)*.1*jaillit-flot*.3*jaillit)+flot2*.09*jaillit);}
  E-=fin*.17+max(0.,abs(u)-.6)*.2*jaillit;
  if(E>0.){float v=E/(.045+.062*jaillit)+flot2*.5;c=mix(vec3(.2,.07,.5),vec3(.5,.2,.95),smoothstep(.2,.26,v));c=mix(c,vec3(.86,.45,1.),smoothstep(.62,.68,v));c=mix(c,vec3(1.,.9,1.),smoothstep(.98,1.05,v)*(1.-fin));a=smoothstep(0.,.006,E);}
  // les quatre lambeaux, poussés de part et d'autre
  for(int i=0;i<4;i++){
    float n=float(i)-1.5,t=n*.13*jaillit;vec2 q=p-T*n*.17*jaillit-AXE*(hasard(vec2(n,2.))-.5)*.16*jaillit;q=vec2(q.x*cos(t)+q.y*sin(t),-q.x*sin(t)+q.y*cos(t));
    float uu=dot(q,AXE),ss=dot(q,T),b=1.,lu=0.,flou=(bruit(q*2.1).b-.5)*.03;
    if(i>0){float w=plaie(i-1,uu,jaillit*.5),x=ss-trace(i-1,uu);if(x<0.)continue;lu=max(lu,smoothstep(.12,0.,x-w)*min(1.,w*45.));b=min(b,w>0. ? x-w+flou*min(1.,w*30.) : 1.);}
    if(i<3){float w=plaie(i,uu,jaillit*.5),x=trace(i,uu)-ss;if(x<0.)continue;lu=max(lu,smoothstep(.12,0.,x-w)*min(1.,w*45.));b=min(b,w>0. ? x-w+flou*min(1.,w*30.) : 1.);}
    b-=fin*.03+fin*fin*.3;float m=smoothstep(-.003,.003,b)*smoothstep(.006,-.006,boite(q,.07));if(m<=0.)continue;
    vec3 k=image(q).rgb;float gris=dot(k,vec3(.3,.59,.11));
    k=mix(k,vec3(.13,.05,.3)+gris*vec3(.75,.5,1.),(.25*temps(200.,440.)+.45*jaillit));k=mix(k,vec3(.55,.22,.95),lu*temps(200.,440.)*.7);k=mix(k,vec3(.09,.03,.17),smoothstep(.024,.014,b));k=mix(k,vec3(.95,.72,1.),smoothstep(.011,.004,b));
    c=mix(c,k,m);a=max(a,m);
  }
  // l'éclair de chaque griffe
  for(int k=0;k<3;k++){float n=float(k),t=(ms-70.-42.*n)/80.,L=k==1 ? .8 : .7,x=(mix(-L,L,t)-u)/.75;if(x>0. && x<1. && t<1.7){float w=.03*pow(sin(3.1416*pow(x,.5)),1.3)*(1.-.4*max(0.,t-1.)),m=smoothstep(.004,-.004,abs(s-trace(k,u))-w)*step(abs(u),L);c=mix(c,vec3(.97,.88,1.),m);a=max(a,m);}}
  a*=smoothstep(1.1,.85,abs(p.x))*smoothstep(H*.5+.4,H*.5+.15,abs(p.y))*score(p.y);gl_FragColor=vec4(c*a,a);
}`,ta=`
${Ji}
void main(){
  float dehors=boite(p,.07),b=-dehors,vit=temps(70.,585.),part=temps(610.,868.);vec2 v=vec2(p.x,p.y/H);float l=length(v);
  // deux rangs de pointes, enroulées comme les pétales de l'attaque
  float an=atan(v.y,v.x)/6.2832+.16*(l-.5),pointe=-1.;
  for(int k=0;k<2;k++){float N=k==0 ? 15. : 9.,x=an*N+float(k)*.4+graine*.3,i=mod(floor(x),N),h=hasard(vec2(i,float(k)+2.)),d=1.-abs(fract(x)-.5-.16*(h-.5))*2.;float t=clamp(vit*1.35-h*.35,0.,1.);
    pointe=max(pointe,(k==0 ? .16 : .3)*t*pow(max(d,0.),1.5)*(1.1-.35*t)+.36*t*t+1.1*max(0.,vit-.8));}
  float avance=pointe-.02,ombre=smoothstep(-.004,.004,avance-b);
  // hors de la carte : une nappe d'ombre aux bords déchirés
  float bec=1.-abs(fract(an*22.+graine*.7)-.5)*2.,nappe=(.015+.05*pointe+(.05+.12*hasard(vec2(floor(an*22.+graine*.7),7.)))*bec*bec*vit)*temps(60.,240.)*(1.-part);nappe=smoothstep(.004,-.004,dehors-nappe);
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11)),pres=smoothstep(.2,0.,b-avance);
  c=mix(c,gris*vec3(.9,.62,.68),.55*vit);c*=1.-.72*pres*min(1.,vit*4.);
  float lisere=smoothstep(.02,.012,abs(b-avance-.006))*step(.01,vit);
  c=mix(c,vec3(.022,.006,.016),ombre);c=mix(c,vec3(.86,.06,.17),lisere*(1.-smoothstep(.93,1.,vit)));
  // l'ombre seule : des nervures rouges, puis elle se replie sur son centre
  float nerf=smoothstep(.055,.03,abs(fract(an*15.+graine*.3)-.5))*ombre*smoothstep(.02,.12,b)*smoothstep(.5,.2,b);c=mix(c,vec3(.4,.02,.09),nerf*.55);
  float fer=part*part*(3.-2.*part),R=mix(1.25,-.1,fer)-.42*sin(fer*3.1416)*(1.-abs(fract(an*9.+.3)-.5)*2.)-.12*fer,garde=smoothstep(.006,-.006,l*1.45-R);
  c=mix(c,vec3(.9,.07,.18),smoothstep(.05,.02,abs(l*1.45-R+.02))*step(.001,part));
  float a=max(smoothstep(.005,-.005,dehors),nappe)*garde;c=mix(vec3(.022,.006,.016),c,smoothstep(.005,-.005,dehors));
  a*=score(p.y);gl_FragColor=vec4(c*a,a);
}`,na=`${gi}
vec3 forme(vec2 o){
  float bout=coeur.x,z=o.y/(H*.5),tend=temps(165.,455.),cran=floor(tend*3.)/3.,f=fract(tend*3.);tend=tend>=1. ? 1. : cran+smoothstep(0.,.55,f)/3.;
  float t0=476.,t=clamp((ms-t0)/360.,0.,1.),ressort=t>0. ? exp(-5.*t)*cos(17.*t) : 1.,serre=exp(-z*z*9.);
  float an=1.5*tend*z*ressort+.028*sin(ms*.5)*temps(380.,470.)*(1.-step(t0,ms));
  if(t>0.)an+=bout*(1.5*(1.-ressort)*.25);
  float x=o.x*(1.-.42*serre*tend*(1.-.35*t)),leve=(sens>0. ? .4 : .28)*smoothstep(0.,.5,tend);
  vec3 q=vec3(x*cos(an),x*sin(an),o.y*(1.-.1*tend*(1.-t)));
  // chaque moitié saute, bascule et retombe
  if(t>0.){float c=bout*H*.25,e=1.-(1.-t)*(1.-t);q.z-=c;q=tourne(normalize(vec3(1.,.35*bout,.2)),bout*(1.9*e))*q;float libre=sens<0. && bout<0. ? .15 : 1.;q.z+=c+bout*.3*e*libre;q.x+=bout*.16*e;q.y+=1.1*t*(1.-t)*libre-.42*t*t;   // libre : le score est juste au-dessus
}
  q.y+=leve;q.z+=sens<0. ? .1*tend : 0.;return q;
}
void main(){
  p=position.xz;cote=coeur.y;parti=clamp((ms-476.)/360.,0.,1.);vec3 q=forme(p);const float e=.01;
  sort=vec4(normalMatrix*cross(forme(p+vec2(0.,e))-q,forme(p+vec2(e,0.))-q),0.);pose(q);${Yi}
}`,ra=`${_i}
void main(){
  float d=length(p-foyer()),front=(ms-75.)*.0052-d,pris=smoothstep(0.,.03,front),serre=temps(300.,470.),neck=exp(-p.y*p.y*22.);
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11));
  vec3 n=normalize(sort.xyz);n*=sign(n.z);
  float brosse=bruit(vec2(p.x*.16,p.y*4.3)).b-.5,grave=dot(image(p+vec2(.008,.011)).rgb-image(p-vec2(.008,.011)).rgb,vec3(.33));
  // le métal renvoie le décor par bandes : un ciel clair, un horizon sombre, un sol gris
  float r=n.y*1.1+n.x*.8+brosse*.16-p.y*.12+.1*sin(p.x*2.+ms*.002),bande=smoothstep(.02,.1,r)*.42+smoothstep(.42,.5,r)*.2+smoothstep(.78,.86,r)*.26+smoothstep(-.1,-.35,r)*.2;
  vec3 acier=mix(vec3(.12,.13,.17),vec3(.93,.96,1.),clamp(bande+.12+(gris-.35)*.42-grave*1.1+brosse*.18,0.,1.));
  c=mix(c,acier,pris*.94);c=mix(c,vec3(1.),smoothstep(.07,.0,abs(front-.03))*(1.-temps(330.,360.)));
  // la contrainte : le col blanchit et se raye, puis la cassure reste vive
  float raye=smoothstep(.1,.03,abs(fract(p.x*9.+p.y*5.+brosse*.5)-.5))*neck*serre;c=mix(c,vec3(.05,.05,.07),raye*.6);c=mix(c,vec3(1.),neck*serre*.35);
  c=mix(c,vec3(1.,.97,.9),smoothstep(.05,.015,cote)*step(.001,parti));c=mix(c,vec3(.95),smoothstep(.022,.012,-boite(p,.07))*pris*.6);
  c=mix(c,vec3(1.),smoothstep(.12,.0,abs(p.x+.9-3.2*(parti-.45)-p.y*.4))*step(.45,parti)*.7);float a=net(-boite(p,.07))*(1.-smoothstep(.7,.98,parti));gl_FragColor=vec4(c*a,a);
}`,ia=`float voile(vec2 q){return (ms-130.)*.00265-length(q-foyer())-(bruit(q*.55+graine*.2).r-.5)*.42;}`,aa=`
${ia}
void main(){
  float F=voile(p),dedans=smoothstep(.005,-.005,boite(p,.07));
  // la poussière encore en place : des grains ronds qui rapetissent chacun à son heure
  float plein=1.,grain=0.,h=0.;const float C=.021;vec2 k0=floor(p/C);
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 k=k0+vec2(i,j),m=(k+.5+.7*(vec2(hasard(k),hasard(k+3.))-.5))*C;float hk=hasard(k+9.),t=clamp((voile(m)-hk*hk*.34)/.13,0.,1.),g=smoothstep(.0035,-.0025,length(p-m)-C*.7*(1.-t)*(1.-.45*hk))*step(t,.97);if(g>grain){grain=g;h=hk;}}
  plein=smoothstep(.0,-.05,F+(bruit(p*2.6).b-.5)*.07);
  float a=dedans*max(plein,grain);if(a<=0.)discard;
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11)),nacre=smoothstep(-.42,-.02,F),onde=bruit(p*.5+ms*.0001).r*3.+p.y*1.3;
  vec3 perle=mix(mix(vec3(1.,.74,.88),vec3(.78,.86,1.),.5+.5*sin(onde*4.)),vec3(1.,.95,.8),.35+.35*sin(onde*4.+2.));
  c=mix(c,perle*(.42+.66*gris),nacre*.72);vec3 poudre=mix(vec3(1.,.66,.84),vec3(1.,.93,.88),clamp(gris*.9+.55*h-.1,0.,1.));c=mix(c,poudre,smoothstep(-.12,.02,F)*.88);c=mix(c,vec3(1.),step(.86,h)*(1.-plein)*(.5+.5*sin(ms*.04+h*90.)));
  gl_FragColor=vec4(c*a,a);
}`,oa=`${gi}
void main(){
  p=position.xz;cote=coeur.y;sort=alea;vec3 g=vec3(coeur.x,0.,coeur.z);vec2 v=g.xz-foyer();float d=length(v),t0=462.+d*46.,t=clamp((ms-t0)/(190.+50.*alea.x),0.,1.),pose1=clamp((t-.72)/.28,0.,1.);
  float jeu=.35*temps(205.,235.)+.65*temps(330.,360.);vec3 q=position-g;q.xz*=1.-.012*jeu-.03*step(.001,t);
  float an=(alea.z-.5)*1.5*sin(min(t/.72,1.)*1.5708);q=tourne(normalize(vec3(alea.x-.5,0.,alea.y-.5)+1e-3),an*(1.-.72*pose1)+(alea.w-.5)*.05*jeu)*q;
  q=tourne(vec3(0.,1.,0.),(alea.y-.5)*.8*t)*q;
  q+=g;q.xz+=normalize(v+(alea.zw-.5)*.3+1e-3)*(.05+.17*alea.w)*(1.-(1.-t)*(1.-t));q.y+=(.2+.22*alea.y)*max(0.,sin(min(t/.72,1.)*3.1416))+.05*alea.x*sin(pose1*3.1416)+.02*jeu*alea.x;
  parti=clamp((ms-618.-70.*alea.w-60.*d)/150.,0.,1.);pose(q);
}`,sa=`${_i}
void main(){
  float d=length(p-foyer()),va=.42*temps(82.,104.)+.4*temps(205.,228.)+.9*temps(330.,356.),court=smoothstep(va,va-.05,d+(bruit(p*1.4).b-.5)*.22),casse=step(462.+d*46.,ms);
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11));c*=mix(1.,.62+.6*max(jour(),0.),max(casse,.4*temps(330.,360.)));
  float n=bruit(p*3.3).b-.5,l=.022+.026*temps(330.,360.),fente=smoothstep(l,l*.55,cote+n*.04)*court,clair=smoothstep(l*2.4,l*1.6,cote+n*.05)*(1.-fente)*court;
  c=mix(c,vec3(.03,.03,.05),fente*(1.-casse*.85));c=mix(c,vec3(.93,.96,1.),clair*(.4+.35*casse));c=mix(c,vec3(.95,.97,1.),smoothstep(.16,.05,d)*temps(70.,84.)*(1.-temps(110.,240.))*.8);
  // le numérique : l'image passe en lignes de balayage, qui s'éteignent une à une ; le contour du tesson reste le dernier
  float rang=floor(p.y*44.),h=hasard(vec2(rang,3.)),num=smoothstep(0.,.25,parti),raie=step(.42,fract(p.y*44.)),contour=smoothstep(.09,.05,cote);
  c=mix(c,vec3(.42,.8,.95)*(.35+gris),num*.72);c=mix(c,vec3(.75,.95,1.),contour*num);
  float vit=mix(1.,raie,num)*step(parti,.22+.62*h),a=net(-boite(p,.07))*max(vit,contour*step(.001,parti)*(1.-smoothstep(.82,1.,parti)));gl_FragColor=vec4(c*a,a);
}`,ca=`
${ia}
attribute vec4 alea;uniform float pixels;varying float age;varying vec4 a;varying vec2 file;
void main(){
  a=alea;file=vec2(1.,0.);vec2 o=(fract(alea.xy*vec2(7.31,5.17)+graine*.3)-.5)*vec2(.94,H*.95);vec3 q=vec3(o.x,.03,o.y);float taille=.02;age=-1.;
#ifdef PSY
  float an=alea.x*6.283,R=.55+.35*alea.y;age=(ms-250.-220.*alea.z)/(700.-250.-220.*alea.z);float s=1.-age*age;an+=age*age*2.2;q=vec3(cos(an)*R*s,(sens>0. ? .36 : .2)*min(1.,age*1.6),sin(an)*R*s*(sens>0. ? 1. : .7));taille=(.02+.03*alea.w)*smoothstep(0.,.2,age);
#endif
#ifdef SPECTRE
  age=(ms-360.-240.*alea.z)/(230.+60.*alea.x);q+=vec3(.12*sin(age*4.+alea.x*9.),.05+.12*age,(sens>0. ? -.42 : -.05)*age);taille=(.03+.045*alea.w)*(1.-.5*age);
#endif
#ifdef DRAGON
  float e=(alea.y-.5)*2.;age=(ms-456.-70.*alea.z)/(200.+150.*alea.x);float s=1.-(1.-age)*(1.-age);vec2 A=vec2(-.45,.893),T=vec2(.893,.45);float k=floor(alea.w*3.)-1.;
  vec2 w=T*k*.235+A*e*.5,d=normalize(T*(k+(alea.x-.5)*1.4)+A*e*1.3+1e-3);w+=d*s*(.35+.4*alea.z);q=vec3(w.x,.06+.3*alea.x*sin(age*3.1416),w.y);file=d;taille=(.035+.045*alea.y)*(1.-.6*age);
#endif
#ifdef TENEBRES
  float an=alea.x*6.283;age=(ms-300.-300.*alea.z)/(230.+60.*alea.y);float s=1.-age*age;an+=age*1.1;q=vec3(cos(an)*.78*s,.05+.12*sin(age*3.),sin(an)*(sens>0. ? .92 : .6)*s);taille=(.025+.035*alea.w)*smoothstep(0.,.25,age);
#endif
#ifdef ACIER
  age=(ms-476.-14.*alea.z)/(130.+210.*alea.x);float s=1.-(1.-age)*(1.-age),an=alea.y*6.283;vec2 d=vec2(cos(an),sin(an)*.75);q=vec3((alea.w-.5)*.4+d.x*(.2+.65*alea.z)*s,(sens>0. ? .42 : .3)+.35*alea.x*s-.7*age*age,d.y*(.2+.6*alea.z)*s);file=d;taille=(.03+.035*alea.w)*(1.-.5*age);
#endif
#ifdef FEE
  age=((voile(o)-.05-.12*alea.z)/.00265)/(190.+120.*alea.w);float n=floor(alea.x*3.),x=age*(.6+.4*age);
  q+=vec3(((n-1.)*.34-o.x)*.62*age*(2.-age)+.12*age*sin(age*4.2+n*2.+ms*.004)+(alea.z-.5)*.08*age,(sens>0. ? .55 : .3)*x*(.55+.6*alea.y),(sens>0. ? -.1 : .12)*x);taille=(alea.y>.93 ? .075 : .012+.013*alea.w*alea.w)*(1.-.4*age);
#endif
#ifdef NORMAL
  vec2 v=o-foyer();age=(ms-464.-length(v)*46.)/(150.+130.*alea.x);float s=1.-(1.-age)*(1.-age);q+=vec3(v.x*.45*s,(.2+.5*alea.y)*4.*age*(1.-age)*.55,v.y*.4*s);taille=(.012+.024*alea.w)*smoothstep(1.,.7,age);
#endif
  if(sens<0.)taille*=smoothstep(H*.5+.08,H*.5-.12,q.y*.6-q.z);
  vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=age<0. || age>1. ? vec4(2.,2.,2.,1.) : projectionMatrix*m;
  gl_PointSize=taille*pixels*length(modelMatrix[0].xyz)/gl_Position.w;
}`,la=`
uniform float ms;varying float age;varying vec4 a;varying vec2 file;
void main(){
  vec2 q=gl_PointCoord*2.-1.,d=normalize(file),l=vec2(dot(q,d),dot(q,vec2(-d.y,d.x)));float fin=smoothstep(1.,.75,age);vec3 c;float f;
#ifdef PSY
  f=.8-length(q);c=mix(vec3(.85,.25,.85),vec3(1.,.8,1.),step(length(q),.45));
#endif
#ifdef SPECTRE
  float t=q.y*.5+.5;f=.42*sqrt(max(0.,t))*(1.15-t)*1.9-abs(q.x+.18*sin(t*4.+ms*.012+a.x*9.));c=mix(vec3(.42,.28,.85),vec3(.8,.72,1.),smoothstep(.1,.22,f));fin*=.8;
#endif
#ifdef DRAGON
  f=.24*(1.-abs(l.x))-abs(l.y)*(.6+.4*a.x);c=mix(vec3(.5,.18,.95),vec3(1.,.8,1.),smoothstep(.06,.1,f));
#endif
#ifdef TENEBRES
  f=.75-abs(q.x)*1.7-abs(q.y);c=mix(vec3(.55,.02,.1),vec3(.98,.2,.28),step(q.x,0.));
#endif
#ifdef ACIER
  f=.13*(1.-abs(l.x))-abs(l.y);c=mix(vec3(1.,.72,.35),vec3(1.,.98,.92),smoothstep(.7,.1,age));
#endif
#ifdef FEE
  if(a.y>.93){float r=length(q);f=.1/(.06+abs(q.x*q.y)*9.)*.6-r*1.05;c=mix(vec3(1.,.82,.92),vec3(1.),smoothstep(.5,.1,r));fin*=.55+.45*sin(ms*.03+a.x*20.);}
  else{f=.85-length(q);c=mix(vec3(1.,.74,.88),vec3(1.,.96,.93),a.w);fin*=.7+.3*sin(ms*.035+a.w*30.);}
#endif
#ifdef NORMAL
  float t=a.x*6.283+age*(a.y-.5)*9.;vec2 r=vec2(q.x*cos(t)-q.y*sin(t),q.x*sin(t)+q.y*cos(t));f=.7-max(abs(r.x)*1.5,abs(r.y))-.35*abs(r.x+r.y);c=mix(vec3(.5,.6,.72),vec3(.95,.98,1.),step(0.,r.x));
#endif
  float o=clamp(f/max(fwidth(f),1e-3)+.5,0.,1.)*fin;gl_FragColor=vec4(c*o,o);
}`,ua=(e,t,...n)=>({nom:e,vols:t,vol:ca,grain:la,couches:n}),da={Psychic:ua(`PSY`,26,{forme:`plan`,fragment:Qi,ordre:-2,y:-.002},{forme:`drap`,vertex:Xi,fragment:Zi,ordre:-1,relief:!0}),Ghost:ua(`SPECTRE`,14,{forme:`plan`,fragment:$i,ordre:-1}),Dragon:ua(`DRAGON`,34,{forme:`plan`,fragment:ea,ordre:-1}),Dark:ua(`TENEBRES`,14,{forme:`plan`,fragment:ta,ordre:-1}),Steel:ua(`ACIER`,34,{forme:`moities`,vertex:na,fragment:ra,ordre:-1,relief:!0}),Fairy:ua(`FEE`,620,{forme:`plan`,fragment:aa,ordre:-1}),Normal:ua(`NORMAL`,34,{forme:`tessons`,vertex:oa,fragment:sa,ordre:-1,relief:!0})},fa=()=>Hi(Wi(22,30,(e,t)=>[e-.5,0,(t-.5)*Y,0,0,0,e,t,e,t]));function pa(){let e=e=>{let t=e*9,n=Math.floor(t),r=e=>($(e+900)-.5)*.17;return r(n)+(r(n+1)-r(n))*(t-n)};return Hi([-1,1].flatMap(t=>Wi(18,22,(n,r)=>{let i=e(n)*(1-r)+t*Y/2*r;return[n-.5,0,i,t,r*Y/2,0,n,r,n,r]})))}var ma={drap:fa,moities:pa,tessons:()=>Ui(3,4,61,!1)},ha=`float vent(){return sens>0. ? -1. : 1.;}
float depart(vec2 q){return 150.+430.*clamp(.5-q.x*vent()*.42+q.y/H*.46+(bruit(q*.42+graine*.17).r-.5)*.55,0.,1.);}`,ga=`${ha}
void main(){
  float reste=depart(p)-70.-ms,a=smoothstep(.004,-.004,boite(p,.07))*smoothstep(-6.,6.,reste);vec3 c=image(p).rgb;
  c=mix(c,c*1.15+vec3(.1,.07,.07),smoothstep(130.,0.,reste)*.6);gl_FragColor=vec4(c*a,a);
}`,_a=`${gi}
${ha}
void main(){
  vec2 c=coeur.xz;float libre=step(150.,coeur.y),d=depart(c)+36.*(alea.w-.5),vie=275.+85.*alea.y,a=clamp((ms-d)/min(vie,876.-d),0.,1.),pret=smoothstep(d-145.,d-10.,ms),e=a*(.4+.6*a);
  // au repos il est à plat, à sa place dans l'image ; puis sa pointe se soulève, et il part
  float an=alea.x*6.283,l=.285*mix(1.,.36+.5*alea.y*alea.y+.12*alea.z,smoothstep(0.,.3,a));l=mix(l,(.05+.07*alea.z)*smoothstep(0.,.12,a),libre);
  vec2 f=vec2(position.x*.8,position.z-.5);float u=position.z;
  vec3 q=vec3(f.x,(.1*pret*pret+.3*smoothstep(0.,.4,a))*(u*u-.25+f.x*f.x*1.6*smoothstep(0.,.3,a)),f.y)*l;
  q=vec3(q.x*cos(an)-q.z*sin(an),q.y,q.x*sin(an)+q.z*cos(an));p=c+q.xz;
  q=tourne(normalize(vec3(alea.y-.5,.35*(alea.z-.5),alea.w-.5)+1e-3),(a*(3.2+4.5*alea.z)+.55*sin(a*9.+alea.x*6.3)*a)*(alea.x>.5 ? 1. : -1.))*q;
  // le courant : il rassemble les pétales, monte, et ondule
  float haut=sens>0. ? 1. : .3,onde=a*5.2+alea.x*2.4-c.y*1.6;vec2 v=c;v.x+=vent()*(sens>0. ? .85 : 1.15)*e*(.55+.7*alea.y)+.085*sin(onde)*smoothstep(0.,.3,a);v.y=mix(c.y,c.y*.72,e)-(.16*a+.72*e)*haut*(.6+.65*alea.z)+.05*cos(onde*1.2)*a;
  q+=vec3(v.x,.004+(.1+(sens>0. ? .42 : .16)*alea.w)*sin(a*2.3),v.y);
  float vu=step(d-146.,ms)*step(a,.999)*mix(1.,step(.001,a),libre);if(sens<0.)vu*=smoothstep(-H*.5-.16,-H*.5+.06,q.z-q.y*.6);
  sort=vec4(position.x*2.,u,pret,vu*smoothstep(1.,.72,a));cote=libre>.5 ? fract(alea.x*9.7) : alea.z*.6+alea.w*.4;parti=a;
  pose(vu>0. ? q : vec3(0.));gl_Position.z-=(coeur.y*.00002+.0004)*gl_Position.w*(1.-smoothstep(0.,.1,a));                   // à plat, chacun garde son rang
}`,va=`${_i}
vec3 teinte(float k){                                                                                                      // du vert tendre au rose, en passant par la crème
  return k<.2 ? vec3(.52,.76,.32) : k<.38 ? vec3(.76,.89,.53) : k<.5 ? vec3(1.,.95,.8) : k<.68 ? vec3(1.,.83,.87) : k<.85 ? vec3(.97,.64,.74) : vec3(.9,.45,.58);}
void main(){
  float w=sort.x,u=sort.y,x=clamp(u+.1*exp(-w*w*22.)*smoothstep(.55,1.,u),0.,1.),large=min(1.,1.32*pow(x,.55)*pow(1.-x,.3)),D=(large-abs(w)-.05)*.1;
  float pas=clamp(fwidth(D),.0004,.0035),forme=smoothstep(-pas,pas,D),pret=sort.z,vole=smoothstep(0.,.22,parti);if(forme<=.02 || sort.w<=0.)discard;
  vec3 c=image(p).rgb,t=teinte(cote);float gris=dot(c,vec3(.3,.59,.11));
  float nerf=smoothstep(.16,.0,abs(fract(w/max(large,.1)*2.5+.5)-.5))*smoothstep(.05,.3,u)*smoothstep(.95,.6,u);
  vec3 fleur=mix(t*vec3(.72,.68,.66),mix(t,vec3(1.),.22),smoothstep(0.,.85,u))*(1.-.13*nerf);
  fleur*=mix(.68+.7*gris,1.,vole)*mix(1.,.78+.4*clamp(jour(),0.,1.),vole);
  c=mix(c,fleur,max(pret*pret*.72,vole));c*=1.-.42*smoothstep(.014,.0,D)*pret*(1.-.6*vole);c+=vec3(.1,.08,.08)*smoothstep(.5,1.,u)*pret*(1.-vole);
  float a=forme*sort.w*smoothstep(.004,-.004,boite(p,.07)-.35*vole);gl_FragColor=vec4(c*a,a);
}`,ya=()=>Hi(Array.from({length:210},(e,t)=>{let n=[1,2,3,4].map(e=>$(t+e*230+40)),r=t%10,i=Math.floor(t/10),a=t>=150,o=a?$(t+7)-.5:(r+.5+($(t+7)-.5)*.5)/10-.5,s=((a?$(t+377):(i+.5+($(t+377)-.5)*.5)/15)-.5)*Y;return Wi(3,5,(e,r)=>[e-.5,0,r,o,t,s,...n])}).flat()),ba={nom:`GOMMAGE`,vols:0,couches:[{forme:`plan`,fragment:ga,ordre:-2},{forme:`petales`,vertex:_a,fragment:va,ordre:-1,relief:!0}]},xa={petales:ya},Sa={Fire:{cede:[240,540]},Water:{cede:[380,520]},Ice:{cede:[480,530]},Electric:{cede:[530,600]},Grass:{cede:[130,400]},Rock:{cede:[430,490]},Ground:{cede:[390,480]},Flying:{cede:[170,240]},Bug:{cede:[110,230]},Poison:{cede:[240,430]},Fighting:{cede:[80,125]},Psychic:{cede:[75,135]},Ghost:{cede:[100,260]},Dragon:{cede:[70,150]},Dark:{cede:[150,420]},Steel:{cede:[120,200]},Fairy:{cede:[130,420]},Normal:{cede:[330,450]}},Ca=`
uniform sampler2D carte,grain;uniform float ms,H,sens,graine;
vec4 bruit(vec2 q){return texture2D(grain,q);}
float hasard(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7))+graine*17.3)*43758.5453);}
float temps(float a,float b){return clamp((ms-a)/(b-a),0.,1.);}
vec2 foyer(){return vec2((fract(graine*.618)-.5)*.5,-sens*H*.36);}
float feu(vec2 p){float n=bruit(p*.5+graine*.13).r*.55+bruit(p*1.2+graine*.37).b*.45;return length((p-foyer())*vec2(1.,.8))*.62+(n-.5)*.85;}
const float FEU0=-.32,FEU1=.98;
`,wa=`
varying vec2 p;
vec4 image(vec2 q){return texture2D(carte,vec2(q.x+.5,.5-q.y/H));}
float boite(vec2 q,float r){vec2 d=abs(q)-vec2(.5,H*.5)+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
float net(float x){return clamp(x/max(fwidth(x),1e-4)+.5,0.,1.);}
float pic(float x){return exp(-x*x);}
`,Ta=`varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Ea=`
float langue(vec2 q,float f){float x=f-feu(q);return smoothstep(.02,-.02,boite(q,.07))*smoothstep(-.06,.0,x)*smoothstep(.11,.01,x);}
void main(){
  float u=temps(90.,650.),f=mix(FEU0,FEU1,u*(.45+.55*u)),x=f-feu(p),dedans=net(-boite(p,.07)),s=ms*.001;
  vec2 q=p+(bruit(p*1.1+vec2(0.,s*.9)).rg-.5)*.05*smoothstep(-.4,-.02,x);
  vec3 c=image(q).rgb;float gris=dot(c,vec3(.3,.59,.11)),fibre=bruit(p*2.3+.2).b;
  c=mix(c,vec3(.66,.36,.14)*(.4+gris*1.1),smoothstep(-.42,-.18,x)*.85);
  c=mix(c,vec3(.05,.035,.035)+.09*fibre*gris,smoothstep(-.22,-.06,x+(fibre-.5)*.1));
  float veine=smoothstep(.035,0.,abs(bruit(p*1.5+.6).b-.5))*smoothstep(-.17,-.02,x);
  c+=vec3(1.,.33,.05)*veine*(.55+.45*sin(ms*.03+p.x*20.));
  c=mix(c,vec3(1.,.46,.08),smoothstep(-.05,-.022,x));c=mix(c,vec3(1.,.86,.5),smoothstep(-.02,-.006,x));
  float reste=dedans*(1.-net(x)),a=reste;vec3 o=c*reste;
  // les cendres tiennent encore un instant à leur place, puis montent en s'effritant
  float loin=max(x,0.);vec2 r=p+vec2((bruit(p*.8+s).g-.5)*.25*loin,loin*.3);
  float trame=bruit(r*1.7+.45).b-.4-loin*.42,cendre=smoothstep(.0,.025,trame)*smoothstep(.0,.03,x)*smoothstep(.02,-.02,boite(r,.07));
  vec3 gc=mix(vec3(.5,.46,.47)*(.35+1.1*bruit(r*3.1).b),vec3(1.,.42,.08),max(smoothstep(.12,.0,loin)*.7,smoothstep(.05,.0,trame)*smoothstep(.4,.1,loin)));
  cendre*=.95*(1.-temps(700.,870.));o=mix(o,gc,cendre*(1.-reste));a=max(a,cendre);
  // de petites flammes dessinées en aplats lèchent le bord vers le haut
  float vif=0.;for(int k=1;k<13;k++){float e=float(k);vif=max(vif,langue(p+vec2((bruit(vec2(p.x*1.6,p.y*.7+s*1.7)).b-.5)*.018*e,e*.013),f)*(1.-e/14.));}
  vif*=.5+.85*(bruit(vec2(p.x*1.7+.3,p.y*.8+s*2.3)).g*.6+bruit(vec2(p.x*1.5,p.y*.7+s*1.9)).b*.4-.15);
  vec3 fl=mix(vec3(.93,.25,.04),vec3(1.,.66,.16),smoothstep(.43,.49,vif));float m=smoothstep(.22,.28,vif)*(1.-temps(640.,780.))*.92;
  o=mix(o,fl,m);a=max(a,m);
  float touche=pic(length(p-foyer())/.16)*temps(20.,90.)*(1.-temps(110.,220.))*dedans;o+=vec3(1.,.55,.15)*touche*.8;a=max(a,touche*.8);
  gl_FragColor=vec4(o,a);
}`,Da=`
vec2 q0;float creux;
// l'épaisseur de l'eau : une nappe qui se perce, puis des gouttes qui s'écartent et s'assèchent
float eau(vec2 e){
  float fond=temps(330.,540.),part=temps(470.,650.),seche=temps(620.,870.),s=ms*.001;vec2 q=q0+e;
  float n=bruit(q*.72+graine*.17+vec2(0.,-s*.12)).r*.72+bruit(q*1.05+.4).g*.28;
  float nappe=min(-boite(q,.07+.2*fond)*mix(26.,5.5,fond),1.)+(n-.5)*4.2*fond-fond*.3-part*1.5;
  if(part<=0.)return nappe;
  vec2 g=(p+e-vec2(0.,.09*seche*seche+.03*part))/(1.+vec2(.2,.1)*part+vec2(.16,.08)*seche),c=floor(g/.17);float somme=0.;
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
    vec2 k=c+vec2(i,j),m=(k+.5+.36*(vec2(hasard(k),hasard(k+7.))-.5)*2.)*.17,v=g-m;v.y*=.82;
    float r=(.03+.052*hasard(k+3.))*(1.-seche*(.35+.65*hasard(k+11.)))*step(boite(m,.07),0.)*smoothstep(1.,.86,seche)+1e-4,d=max(0.,1.-dot(v,v)/(5.*r*r));
    somme+=1.56*d*d;
  }
  return max(nappe,(min(somme,2.2)-1.)*1.3-(1.-part)*(1.-part)*1.1);
}
void main(){
  float s=ms*.001,trouble=temps(100.,400.),fond=temps(330.,540.),part=temps(470.,650.);
  vec2 v=p-foyer();float r=length(v),front=(ms-70.)*.0052,onde=smoothstep(front,front-.35,r)*(1.-.75*fond);
  vec2 pente=normalize(v+1e-4)*sin(r*24.-ms*.034)*onde*(.018+.03*trouble);
  vec2 houle=(vec2(bruit(p*.42+vec2(s*.35,graine*.1)).r,bruit(p*.42+vec2(.5,s*.4)).g)-.5)*trouble*trouble*(.2+.24*fond);
  float coule=(.05+.5*bruit(vec2(p.x*.55+graine*.2,.3)).r)*fond*fond*.4;
  q0=p+pente+houle-vec2(0.,coule);
  float F=eau(vec2(0.)),nappe=smoothstep(-.02,.02,-boite(p,.07)),a=mix(net(F),smoothstep(-.05,.05,F),fond);
  vec2 g=vec2(eau(vec2(.014,0.))-F,eau(vec2(0.,.014))-F)*fond;g/=1.+length(g);
  vec3 c=image(clamp(q0+g*.12,vec2(-.48,-H*.485),vec2(.48,H*.485))).rgb;
  vec3 bleu=mix(vec3(.07,.42,.78),vec3(.45,.86,1.),clamp(dot(c,vec3(.3,.59,.11))*1.3+.1,0.,1.));
  c=mix(c,bleu,smoothstep(front,front-.5,r)*(.26+.2*trouble)+.3*fond);
  c+=vec3(.55,.85,1.)*smoothstep(.72,.98,sin(r*24.-ms*.034))*onde*.42;
  float caust=abs(bruit(q0*1.05+vec2(s*.3,-s*.22)).r-.5);c+=vec3(.5,.85,1.)*smoothstep(.035,.0,caust)*trouble*.4*(1.-.7*fond);
  // une goutte a un bord profond, un liseré clair et un reflet
  c=mix(c,vec3(.03,.22,.54),fond*.6*smoothstep(.75,.2,F));c=mix(c,vec3(.7,.93,1.),fond*smoothstep(.2,.06,F)*.8);
  c=mix(c,vec3(1.),smoothstep(.2,.3,dot(g,vec2(.6,.8)))*smoothstep(.12,.3,F)*smoothstep(1.,.75,F)*fond*.85);
  float touche=pic((r-ms*.0011)/.035)*temps(20.,70.)*(1.-temps(120.,230.))*nappe;c+=vec3(.6,.9,1.)*touche*.7;
  gl_FragColor=vec4(c*a,a);
}`,Oa=`
// x : la distance à l'arc ; y : 1 sur sa longueur
vec2 arc(vec2 q,float i,float k){
  float t=hasard(vec2(i,k*.5))*6.283,l=.55+.55*hasard(vec2(k,i+3.));vec2 a=foyer()*(1.-temps(430.,540.)),d=vec2(cos(t),sin(t)*1.2);
  float u=dot(q-a,d)/dot(d,d)/l,w=dot(q-a,vec2(-d.y,d.x))/length(d);
  w+=(bruit(vec2(u*.42+i*.31+k*.17,i*.23+k*.41)).b-.5)*.42*smoothstep(0.,.25,u)+(bruit(vec2(u*1.7+k*.3,i*.7)).b-.5)*.07;
  return vec2(abs(w),smoothstep(-.01,.01,u)*smoothstep(1.,.8,u));
}
void main(){
  float k=floor(ms/42.),charge=temps(90.,400.),casse=temps(515.,700.),r=length(p-foyer()),dehors=boite(p,.07);
  float rang=floor((p.y/H+.5)*22.),saut=hasard(vec2(rang,k)),a=charge*(.55+.45*hasard(vec2(k,2.)));
  float dx=(saut>.7 ? (hasard(vec2(k,rang))-.5)*.3*a : 0.)+(hasard(vec2(rang,9.))-.5)*.8*casse*casse;
  vec2 q=p+vec2(dx,0.),bloc=floor(q/.056);
  float seuil=hasard(bloc+.5)+.02-casse*1.12,tient=step(0.,seuil);q=mix(q,(bloc+.5)*.056,step(.001,casse)*.6);
  float sep=.028*a+.05*casse;vec3 c=vec3(image(q+vec2(sep,0.)).r,image(q).g,image(q-vec2(sep,0.)).b);
  float gris=dot(c,vec3(.3,.59,.11)),gagne=smoothstep((ms-80.)*.006,(ms-80.)*.006-.4,r);
  c=mix(c,mix(vec3(.09,.06,.13),vec3(1.,.87,.42),gris*1.35),(.12+.4*charge)*gagne);
  c*=1.-charge*(.08+.38*step(.62,hasard(vec2(k,5.))))+.1*charge*sin(p.y*150.);
  float front=fract((ms-80.)/210.)*1.9;c+=vec3(1.,.76,.2)*pic((r-front)/.05)*step(80.,ms)*(1.-temps(430.,500.))*.8;
  c=mix(c,c*1.7+vec3(.12,.085,.05),temps(485.,518.)-temps(520.,580.));
  c=mix(c,vec3(1.,.8,.28),smoothstep(.16,.0,seuil)*step(.001,casse)*.85);                      // chaque carré s'embrase avant de lâcher
  float opaque=smoothstep(.006,-.006,boite(q,.03))*tient;vec3 o=c*opaque;
  float vie=temps(90.,170.)*(1.-temps(660.,790.)),ame=0.,halo=0.;
  for(int i=0;i<4;i++){float e=float(i);if(hasard(vec2(k,e+20.))<(ms>560. ? .45 : .8)){vec2 d=arc(p,e,k);ame=max(ame,smoothstep(.013,.006,d.x)*d.y);halo=max(halo,(smoothstep(.03,.02,d.x)*.8+pic(d.x/.06)*.22)*d.y);}}
  ame*=vie*smoothstep(.34,.2,dehors);halo*=vie*smoothstep(.34,.12,dehors);
  o=mix(o,vec3(1.,.72,.1),halo);opaque=max(opaque,halo);o=mix(o,vec3(1.,.98,.82),ame);opaque=max(opaque,ame);
  gl_FragColor=vec4(o,opaque);
}`,ka=`
attribute vec3 coeur;attribute vec4 alea;varying vec2 p;varying float cote,parti;varying vec3 lieu;
${hi}
void main(){
  p=position.xz;cote=coeur.y;
  vec3 g=vec3(coeur.x,0.,coeur.z);vec2 v=g.xz-foyer();float d=length(v);
  float pris=temps(150.+d*170.,330.+d*170.),t=clamp((ms-478.-d*42.)/(860.-478.-d*42.),0.,1.),k=1.-pow(1.-t,2.6);
  vec3 q=vec3(position.x,cote*(.05+.07*alea.x)*pris,position.z)-g;
  parti=t;
  q=tourne(normalize(alea.xyz-.5+1e-3),(alea.w>.5 ? 1. : -1.)*k*(1.6+3.2*alea.y))*q*(1.-.85*t*t*t);
  vec2 dir=normalize(v+(alea.yz-.5)*.5+1e-3);
  q+=g+vec3(dir.x*k*(.28+.42*alea.z),k*(1.25-1.05*t)*(.35+.9*alea.x),dir.y*k*(.28+.42*alea.z));
  q.x+=step(430.,ms)*step(ms,480.)*.008*sin(ms*.4+alea.x*9.);                    // la glace travaille avant de céder
  vec4 m=modelViewMatrix*vec4(q,1.);lieu=m.xyz;gl_Position=projectionMatrix*m;
}`,Aa=`
varying float cote,parti;varying vec3 lieu;
void main(){
  float d=length(p-foyer()),t=(ms-90.)*.0043,aiguille=abs(bruit(p*1.05+graine*.21).b-.5)*1.5+abs(bruit(p*2.4+.3).b-.5)*.6,gel=t-d-aiguille*.55,pris=smoothstep(0.,.1,gel);
  vec3 c=image(p).rgb;float gris=dot(c,vec3(.3,.59,.11));
  vec3 n=normalize(cross(dFdx(lieu),dFdy(lieu)));n*=sign(n.z);
  float jour=dot(n,normalize(vec3(-.45,.6,.65))),taille=smoothstep(.25,.95,jour),dur=temps(280.,440.);
  vec3 glace=mix(vec3(.16,.42,.66),vec3(.82,.96,1.),clamp(gris*.75+taille*.62-.12,0.,1.));
  c=mix(c,glace,pris*(.5+.24*dur));
  float nervure=smoothstep(.05,.0,abs(bruit(p*1.9+.7).b-.5))*pris*(1.-parti);c=mix(c,vec3(.93,.99,1.),nervure*.55);
  c=mix(c,vec3(.95,1.,1.),smoothstep(.07,.0,abs(gel-.02))*step(-.02,gel)*(1.-dur)*.9);                                     // le front du givre
  float arete=1.-smoothstep(.0,.07,cote);c=mix(c,vec3(.93,.99,1.),arete*pris*temps(260.,430.)*.9);
  c+=vec3(1.)*smoothstep(.965,.995,jour)*dur*.55;
  float a=net(-boite(p,.07))*(1.-smoothstep(.72,1.,parti));gl_FragColor=vec4(c*a,a);
}`,ja=`
attribute vec4 alea;uniform float pixels;varying float age;varying vec4 a;
void main(){
  a=alea;vec2 o=(fract(alea.xy*vec2(7.31,5.17)+graine*.3)-.5)*vec2(.94,H*.95),v=o-foyer();vec3 q=vec3(o.x,.02,o.y);float taille=.02;age=-1.;
#ifdef FEU
  float u=clamp((feu(o)-FEU0)/(FEU1-FEU0),0.,1.),ne=90.+560.*((-.45+sqrt(.2025+2.2*u))/1.1);
  age=(ms-ne)/(200.+220.*alea.z);
  q+=vec3(sin(age*5.+alea.x*20.)*.05+(alea.y-.5)*.25*age,(.25+.7*alea.x)*age,-(.1+.25*alea.y)*age);
  taille=(alea.w<.55 ? .05 : .026)*(.6+.8*alea.z)*(1.-.75*age);
#endif
#ifdef EAU
  age=(ms-440.-150.*alea.z)/(230.+150.*alea.x);float s=1.-(1.-age)*(1.-age);
  q+=vec3(v.x*.55*s,(.3+.55*alea.y)*4.*age*(1.-age)*.6,v.y*.42*s+.06*age);taille=(.03+.055*alea.w*alea.w)*(1.-.55*age*age);
#endif
#ifdef GLACE
  age=(ms-480.-30.*alea.z)/(190.+190.*alea.x);float s=1.-pow(1.-clamp(age,0.,1.),2.4);
  q+=vec3(v.x*(.5+.8*alea.y)*s,(.3+.8*alea.x)*s-.35*age*age,v.y*(.5+.8*alea.y)*s);taille=(.02+.03*alea.w)*(1.-.8*age);
#endif
#ifdef ELECTRIK
  age=(ms-515.-70.*alea.z)/(110.+170.*alea.x);float s=1.-pow(1.-clamp(floor(age*7.)/7.,0.,1.),2.);
  q+=vec3(v.x*(.6+1.1*alea.y)*s,.5*alea.x*s,v.y*(.5+.9*alea.y)*s);taille=(.014+.03*alea.w*alea.w)*(1.-.6*age);
#endif
  vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=age<0. || age>1. ? vec4(2.,2.,2.,1.) : projectionMatrix*m;
  gl_PointSize=taille*pixels*length(modelMatrix[0].xyz)/gl_Position.w;
}`,Ma=`
varying float age;varying vec4 a;
void main(){
  vec2 q=gl_PointCoord*2.-1.;float t=a.x*6.283+age*(a.y-.5)*9.;vec3 c;float f;
  vec2 r=vec2(q.x*cos(t)-q.y*sin(t),q.x*sin(t)+q.y*cos(t));
#ifdef FEU
  if(a.w<.55){f=.62-max(abs(r.x)*(1.+.7*a.z),abs(r.y))-.25*abs(r.x+r.y)*a.y;c=mix(vec3(1.,.42,.08),vec3(.17,.15,.16),smoothstep(.0,.35,age));}
  else {f=.75-length(q);c=mix(vec3(1.,.85,.45),vec3(.95,.3,.05),smoothstep(.0,.7,age+length(q)*.4));}
#endif
#ifdef EAU
  float l=length(q);f=.92-l;c=mix(vec3(.12,.5,.86),vec3(.04,.26,.6),smoothstep(.2,.8,l+q.y*.2));c=mix(c,vec3(.7,.93,1.),smoothstep(.66,.8,l));c=mix(c,vec3(1.),smoothstep(.3,.18,length(q-vec2(-.32,-.36))));
#endif
#ifdef GLACE
  f=.8-abs(r.x)*1.5-abs(r.y)*.9;c=mix(vec3(.55,.83,.97),vec3(.97,1.,1.),step(0.,r.x));
#endif
#ifdef ELECTRIK
  f=.8-max(abs(q.x),abs(q.y));c=mix(vec3(1.,.95,.7),vec3(1.,.68,.08),step(.35,age));
#endif
  float o=clamp(f/max(fwidth(f),1e-3)+.5,0.,1.)*smoothstep(1.,.75,age);gl_FragColor=vec4(c*o,o);
}`,Na={Fire:{nom:`FEU`,vols:130,couches:[{forme:`plan`,fragment:Ea,ordre:-1}]},Water:{nom:`EAU`,vols:46,couches:[{forme:`plan`,fragment:Da,ordre:-1}]},Ice:{nom:`GLACE`,vols:44,couches:[{forme:`cristaux`,vertex:ka,fragment:Aa,ordre:-1,relief:!0}]},Electric:{nom:`ELECTRIK`,vols:54,couches:[{forme:`plan`,fragment:Oa,ordre:-1}]},...Vi,...da,Grass:ba};function Pa(){let e=Array.from({length:28},(e,t)=>[(t%4+.5+($(t)-.5)*.85)/4,(Math.floor(t/4)+.5+($(t+50)-.5)*.85)/7*Y]),t=[],n=[],r=[];return e.forEach((i,a)=>{let o=St(i,e),s=o.reduce((e,t)=>e+t[0],0)/o.length-.5,c=o.reduce((e,t)=>e+t[1],0)/o.length-Y/2;o.forEach((e,i)=>{let l=o[(i+1)%o.length];t.push(e[0]-.5,0,e[1]-Y/2,s,0,c,l[0]-.5,0,l[1]-Y/2),n.push(s,0,c,s,1,c,s,0,c);for(let e=0;e<3;e++)r.push($(a+100),$(a+200),$(a+300),$(a+400))})}),new o().setAttribute(`position`,new y(t,3)).setAttribute(`coeur`,new y(n,3)).setAttribute(`alea`,new y(r,4))}function Fa(e,t,n,r,i){let a=new Se(2.24,Y+1.24).rotateX(-Math.PI/2),c=new U,l=new Map([[`plan`,a]]),u=e=>{let t=l.get(e);return t||(t=e===`cristaux`?Pa():{...qi,...ma,...xa}[e](),l.set(e,t)),t},d=new o,f=Math.max(...Object.values(Na).map(e=>e.vols));d.setAttribute(`position`,new y(new Float32Array(f*3),3)).setAttribute(`alea`,new y(Array.from({length:f*4},(e,t)=>$(t+700)),4));let p=[0,1].map(e=>{let n=document.createElement(`canvas`),i=new s(n),a={carte:{value:i},grain:{value:r},ms:{value:0},H:{value:Y},sens:{value:e?1:-1},graine:{value:e*5+Math.floor(Math.random()*90)},pixels:{value:1}};i.generateMipmaps=!1,i.minFilter=j;let o=new x,c=new Map;return o.visible=!1,t.add(o),{toile:n,texture:i,u:a,g:o,par:c,cle:``,prete:!1}}),m=[],h=(e,t)=>{let n=e.par.get(t);if(n)return n;let{nom:r,vols:a,vol:o=ja,grain:s=Ma,couches:c}=Na[t],l={uniforms:e.u,defines:{[r]:1},transparent:!0,premultipliedAlpha:!0,depthWrite:!1},f=c.map(({forme:e,vertex:t,fragment:n,ordre:r,y:i=0,relief:a=!1})=>{let o=new F(u(e),new Pe({...l,depthWrite:a,side:a?2:0,vertexShader:t?Ca+t:Ta,fragmentShader:Ca+wa+n}));return o.renderOrder=r,o.position.y=i,o}),p=d.clone();p.setDrawRange(0,a);let h=new we(p,new Pe({...l,vertexShader:Ca+o,fragmentShader:s}));h.renderOrder=3,n=new x,n.add(...f,h),n.visible=!1;for(let e of n.children)e.layers.set(i),e.frustumCulled=!1;return e.g.add(n),e.par.set(t,n),m.push(n),n};return{prepare:r=>p.forEach((i,a)=>{for(let o of r[1-a]??[])Object.hasOwn(Na,o)&&!i.par.has(o)&&e.compile(h(i,o),n,t)}),chauffe:()=>{let t=m.findIndex(t=>t.children.every(t=>e.properties.get(t.material).currentProgram?.isReady()));if(t<0)return;let r=m.splice(t,1)[0],a=n.layers.mask,o=r.visible;r.visible=!0,n.layers.set(i),e.setScissor(0,0,1,1),e.setScissorTest(!0),e.render(r,n),e.setScissorTest(!1),n.layers.mask=a,r.visible=o},carte:(t,n,r)=>{let i=p[t];if(i.cle!==n||!i.prete){i.cle=n,i.u.graine.value=(i.u.graine.value+7)%97;try{i.prete=r(i.toile)}catch{i.prete=!1}i.prete&&(i.texture.dispose(),i.texture.needsUpdate=!0,e.initTexture(i.texture))}return i.prete},regle:(t,r,i=0,a,o=0,s=1,l=Y)=>{let u=p[t];if(u.g.visible=!!r,!r)return;let d=h(u,r);for(let e of u.par.values())e.visible=e===d;e.getDrawingBufferSize(c),u.u.ms.value=i,u.u.pixels.value=n.projectionMatrix.elements[5]*c.y/2,u.g.position.set(a.x,o,a.z),u.g.scale.set(s,s,l/s*s/Y)},dispose:()=>{l.forEach(e=>e.dispose()),d.dispose();for(let e of p){e.texture.dispose();for(let t of e.par.values())for(let e of t.children)e.material.dispose(),e.isPoints&&e.geometry.dispose()}}}}var Ia=new Map,La=e=>{let t=Ia.get(e);return t||(t=new Image,t.crossOrigin=`anonymous`,t.src=e,t.decode().catch(()=>{}),Ia.set(e,t),Ia.size>24&&Ia.delete(Ia.keys().next().value)),t},Ra=e=>e.complete&&e.naturalWidth>0,za=e=>[...e.querySelectorAll(`img`)].filter(e=>!e.hidden),Ba=e=>za(e).forEach(e=>La(e.src));function Va(e){let t=[``],n=0;for(let r of e)r===`(`&&n++,r===`)`&&n--,r===`,`&&!n?t.push(``):t[t.length-1]+=r;return t.map(e=>e.trim())}function Ha(e){let t=/^(.*\)|\S+)\s+([\d.]+)%$/.exec(e);return t?[t[1],t[2]/100]:[e,null]}function Ua(e,t,n,r){let i=/^(linear|radial)-gradient\((.*)\)$/s.exec(t);if(!i)return null;let a=Va(i[2]),o=/deg$|^at |^ellipse|^circle/.test(a[0])?a.shift():``,s;if(i[1]===`linear`){let t=(parseFloat(o)||180)*Math.PI/180,i=(Math.abs(n*Math.sin(t))+Math.abs(r*Math.cos(t)))/2,a=Math.sin(t)*i,c=-Math.cos(t)*i;s=e.createLinearGradient(n/2-a,r/2-c,n/2+a,r/2+c)}else{let[,t,r]=/at ([\d.]+)% ([\d.]+)%/.exec(o)??[``,`50`,`50`],i=t/100*n,a=r/100*n;s=e.createRadialGradient(i,a,0,i,a,Math.max(i,n-i)*Math.SQRT2)}let c=a.map(Ha),l=c.length-1;return c.forEach(([e,t],n)=>s.addColorStop(t??n/l,e)),s}function Wa(e,t,n=3){if(!za(e).every(e=>Ra(La(e.src))))return!1;let r=e.offsetWidth,i=e.offsetHeight,a=t.getContext(`2d`,{willReadFrequently:!0});t.width=r*n,t.height=i*n;let o=(t,r,i,s)=>{let c=getComputedStyle(t),l=t.offsetWidth,u=t.offsetHeight;if(c.display===`none`||c.visibility===`hidden`||t.hidden)return;let d=s*(t===e?1:+c.opacity),f=parseFloat(c.borderTopWidth)||0;a.setTransform(n,0,0,n,r*n,i*n),a.globalAlpha=d;let p=(e=0)=>{a.beginPath(),a.roundRect(e,e,l-2*e,u-2*e,Math.max(0,Math.min(parseFloat(c.borderRadius)||0,u/2)-e))};if(l&&u){c.backgroundColor!==`rgba(0, 0, 0, 0)`&&(p(),a.fillStyle=c.backgroundColor,a.fill());for(let e of c.backgroundImage===`none`?[]:Va(c.backgroundImage).reverse()){let t=Ua(a,e,l,u);t&&(a.save(),p(),a.clip(),a.fillStyle=t,e.startsWith(`radial`)&&a.scale(1,u/l),a.fillRect(0,0,l,e.startsWith(`radial`)?l:u),a.restore())}f&&c.borderTopStyle!==`none`&&(p(f/2),a.lineWidth=f,a.strokeStyle=c.borderTopColor,a.stroke())}if(t instanceof HTMLImageElement){let e=La(t.src),n=c.objectFit===`contain`?Math.min(l/e.naturalWidth,u/e.naturalHeight):0,r=n?e.naturalWidth*n:l,i=n?e.naturalHeight*n:u;if(a.save(),c.clipPath.startsWith(`polygon`)){a.beginPath();for(let[e,t]of c.clipPath.slice(8,-1).split(`,`).map(e=>e.trim().split(/\s+/).map(parseFloat)))a.lineTo(e/100*l,t/100*u);a.clip()}a.drawImage(e,(l-r)/2,(u-i)/2,r,i),a.restore()}let m=[...t.childNodes].filter(e=>e.nodeType===3).map(e=>e.nodeValue).join(``).trim();if(m&&l){let e=c.textTransform===`uppercase`?m.toUpperCase():m,t=parseFloat(c.paddingLeft)+f,n=parseFloat(c.paddingRight)+f;a.font=`${c.fontWeight} ${c.fontSize} ${c.fontFamily}`,a.fillStyle=c.color,a.textBaseline=`middle`,a.letterSpacing=c.letterSpacing===`normal`?`0px`:c.letterSpacing;let r=c.textAlign===`center`;a.textAlign=r?`center`:`left`,a.fillText(e,r?l/2:t,u/2+.5,l-t-n)}for(let e of t.children)if(e instanceof HTMLElement){let n=e.offsetLeft,a=e.offsetTop,s=e.offsetParent;s===t?(n+=t.clientLeft,a+=t.clientTop):s===t.offsetParent&&(n-=t.offsetLeft,a-=t.offsetTop),o(e,r+n,i+a,d)}};return o(e,0,0,1),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,!0}var Ga=[380,700,1100,1500,2050,2650,3050,3400],Ka=[[[.34,.27,.26,.3,.36,.02,.18,.5,0],[.3,.205,.215,.335,.42,.15,.64,.42,1],[.05,.23,.365,.43,.42,.17,.64,.42,1],[.02,.2,.33,.3,.1,.3,.62,.7,.35],[.16,.1,.17,.3,.4,.06,.4,.5,.14],[.17,.105,.205,.33,.45,.13,.53,.42,.85],[.15,.12,.2,.3,.4,.3,.75,.5,.25],[.14,.13,.2,.28,.36,.5,.9,.5,0]],[[.4,.35,.3,.26,.2,.85,1,.5,0],[.45,.4,.34,.27,.12,.72,.94,.6,.3],[.42,.43,.365,.23,-.02,.38,.85,.58,1],[.1,.3,.33,.22,0,.58,.8,.3,.3],[.1,.3,.3,.2,.05,.75,1,.5,0],[.1,.3,.3,.2,.05,.75,1,.5,0],[.1,.3,.3,.2,.05,.75,1,.5,0],[.1,.3,.3,.2,.05,.75,1,.5,0]],[[.95,.86,.8,.84,.9,0,.12,.5,0],[.86,.7,.685,.82,.8,.13,.88,.38,1],[.79,.665,.6,.65,.76,-.06,.64,.34,1],[.86,.8,.8,.86,.9,.02,.46,.5,.3],[.8,.79,.84,.9,.88,.05,.45,.35,.22],[.715,.765,.845,.92,.9,.1,.62,.3,.7],[.72,.78,.84,.88,.86,.3,.9,.5,.25],[.72,.78,.84,.86,.84,.5,1,.5,0]],[[.5,.55,.6,.55,.42,.9,1.05,.5,0],[.6,.66,.635,.545,.24,.57,.93,.55,.9],[.4,.47,.62,.84,.63,.4,1.04,.64,1],[1.15,1.08,1,.9,.62,.55,1.05,.72,1],[1.2,1.12,1.03,.93,.66,.68,1.05,.62,.75],[1.1,1.06,1,.9,.585,.5,1.06,.65,1],[1.1,1.05,.98,.87,.56,.72,1.12,.6,.3],[1.1,1.04,.96,.85,.54,.85,1.2,.5,0]]],qa=Ka.length;function Ja(e){let t=[],n=[],r=Math.min(Ga.at(-1),Math.max(Ga[0],e)),i=Math.max(0,Ga.findLastIndex(e=>e<r)),a=Ga[i+1]-Ga[i],o=(r-Ga[i])/a;for(let r of Ka){let s=(e,t)=>(e&&e<Ga.length-1?(r[e+1][t]-r[e-1][t])/(Ga[e+1]-Ga[e-1]):0)*a,c=r[i].map((e,t)=>{let n=r[i+1][t];return t===8?e+(n-e)*pt(o):(2*e-2*n+s(i,t)+s(i+1,t))*o**3+(3*n-3*e-2*s(i,t)-s(i+1,t))*o*o+s(i,t)*o+e});t.push(2*c[0]-c[1],...c.slice(0,5),2*c[4]-c[3]),n.push(...c.slice(5,8),e<=Ga[0]||e>=Ga.at(-1)?0:c[8])}return{hauteurs:t,fenetres:n}}function Ya(e){let t=1-pt(q(e,2900,3230));return{nuit:pt(q(e,150,480))*(1-pt(q(e,3060,3470))),support:pt(q(e,170,430))*(1-.4*pt(q(e,800,1400)))*(1-pt(q(e,2980,3380))),portrait:pt(q(e,1180,1440))*t,eclos:pt(q(e,1310,1690)),pose:1-(1-q(e,1240,1860))**2,reste:t}}var Xa=`varying vec2 vLieu;void main(){vLieu=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Za=`uniform vec2 taille;uniform float nuit,support,portrait,eclos,sens,ms;uniform mat3 dalle;uniform vec4 lanceur,autre,cadre;uniform vec2 ecran;
uniform float hauteurs[${7*qa}];uniform vec4 fenetres[${qa}];uniform sampler2D visage;varying vec2 vLieu;
const vec3 blanc=vec3(1.,.9,1.),violet=vec3(.64,.27,1.),fonce=vec3(.33,.09,.8);
float effile(float u,float crete){return u<=0.||u>=1. ? 0. : pow(sin(1.5708*(u<crete ? u/crete : (1.-u)/(1.-crete))),2.);}
vec3 courbe(int c,vec2 p,float fin){
  vec4 f=fenetres[c];float n=effile((p.x-f.x)/(f.y-f.x),f.z)*f.w;if(n<.002)return vec3(0.);
  float u=p.x*4.+1.;int i=int(clamp(floor(u),1.,4.))+7*c;float t=u-float(i-7*c),a=hauteurs[i-1],b=hauteurs[i],g=hauteurs[i+1],h=hauteurs[i+2];
  float y=.5*(2.*b+t*((g-a)+t*((2.*a-5.*b+4.*g-h)+t*(3.*b-a-3.*g+h)))),pente=2.*((g-a)+t*(2.*(2.*a-5.*b+4.*g-h)+t*3.*(3.*b-a-3.*g+h)));
  float d=(p.y-y)/sqrt(1.+pow(pente*taille.y/taille.x,2.))/fin,k=float(c);
  float trait=exp(-pow(d/(.0011+.0036*n),2.)),lueur=exp(-abs(d)/(.006+.012*n)),nappe=exp(-abs(d)/(d>0. ? .1 : .05));
  float brin=exp(-pow((d-.013*sin(p.x*8.+k*2.1+ms*.0011)-.004)/.0014,2.))*.5;                    // un second fil, qui s'écarte et revient
  return n*(blanc*trait*1.5+violet*(lueur*.8+brin)+fonce*nappe*.42);
}
// la distance au bord d'un support de Dresseur (stationDecor.ts, portrait) ; p : dans son repère
float ecu(vec2 p){
  const vec2 s[6]=vec2[6](vec2(0.,-1.2),vec2(.2925,-1.128),vec2(.65,-.864),vec2(.65,.84),vec2(.2275,1.14),vec2(0.,1.2));
  p.x=abs(p.x);float d=1e3,dedans=-1e3;
  for(int i=0;i<5;i++){vec2 e=s[i+1]-s[i],w=p-s[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,length(b));dedans=max(dedans,w.x*e.y-w.y*e.x);}
  return dedans<0. ? -d : d;
}
float hasard(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 v=vLieu,p=vec2(sens>0. ? v.x : 1.-v.x,1.-v.y);
  vec3 w=dalle*vec3(v*2.-1.,1.);vec2 sol=w.xy/w.z,o=abs(sol)/ecran;                               // sol : le point du plateau sous ce pixel
  float dalleSombre=1.-smoothstep(.84,1.02,max(max(o.x,o.y),(o.x+o.y)/1.55));
  float a=nuit*mix(.62,.87,dalleSombre);
  float d=ecu((sol-lanceur.xy)/lanceur.zw),d2=ecu((sol-autre.xy)/autre.zw);
  a*=1.-support*(1.-smoothstep(-.07,.03,d));a*=1.-.3*(1.-smoothstep(-.03,.1,d2));
  vec3 c=vec3(0.);float fin=min(1.,.35+.4*taille.x/taille.y);
  for(int i=0;i<${qa};i++)c+=courbe(i,p,fin);
  // le support du Dresseur : un liseré de lumière chaude, un halo violet qui déborde sur la dalle
  c+=support*(vec3(1.,.84,.58)*exp(-pow(d/.019,2.))*1.7+vec3(1.,.62,.36)*exp(-abs(d)/.06)*.4+violet*exp(-max(d,0.)/.5)*(d>0. ? .5 : .16));
  // le portrait : la lueur violette de sa silhouette, son liseré, et la ligne de lumière où il est posé
  vec2 q=(v-cadre.xy)/cadre.zw,uv=(q-.5)/1.5+.5;vec4 s=vec4(0.);
  if(portrait>0.){
    s=texture(visage,uv);
    float pres=textureLod(visage,uv,3.).a,loin=.45*textureLod(visage,uv,4.6).a+.55*textureLod(visage,uv,5.8).a,bord=s.a*(1.-smoothstep(.45,.98,pres));
    c+=portrait*violet*loin*(1.-s.a*mix(.82,1.,eclos))*.85;
    c+=portrait*(blanc*exp(-pow((q.y-.012)*cadre.w/.0016,2.))*.75+violet*exp(-abs(q.y-.012)*cadre.w/.008)*.6)*exp(-pow((q.x-.5)/.5,2.));
    c+=portrait*(1.-eclos)*vec3(.86,.62,1.)*(bord*bord*2.2+bord*.25);                                              // d'abord sa silhouette, tracée de lumière, puis lui
    s.rgb+=vec3(.74,.4,1.)*bord*.8;s*=portrait*eclos;
  }
  c=1.-exp(-1.25*c);
  vec3 rgb=vec3(.05,.022,.1)*a+c;
  rgb=rgb*(1.-s.a)+s.rgb+(hasard(gl_FragCoord.xy)-.5)/170.*step(.001,a);                          // un grain d'un demi-ton : les longs dégradés sombres ne font pas de bandes
  gl_FragColor=vec4(rgb,a+s.a*(1.-a));
}`,Qa=`uniform vec4 cadre;varying vec2 vLieu;void main(){vLieu=vec2(position.x*1.34,(position.y*.5+.5)*1.6800000000000002-0.34);
  gl_Position=vec4((cadre.xy+cadre.zw*vec2(vLieu.x*.5+.5,vLieu.y))*2.-1.,0.,1.);}`,$a=e=>`uniform float ms,pose,reste;uniform vec2 demi;uniform sampler2D embleme;varying vec2 vLieu;${e}
void main(){gl_FragColor=reste<=0. ? vec4(0.) : symbole(vLieu)*reste;}`;function eo(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`));let r=new s(n);return r.premultiplyAlpha=!0,r.generateMipmaps=!0,r.minFilter=oe,r}function to(e,t,n){let r=new Se(2,2),i=(e,t,n,i)=>{let a=new F(r,new Pe({uniforms:n,vertexShader:e,fragmentShader:t,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205}));return a.frustumCulled=!1,a.renderOrder=i,a},a={taille:{value:new U(1,1)},nuit:{value:0},support:{value:0},portrait:{value:0},eclos:{value:0},sens:{value:1},ms:{value:0},dalle:{value:new fe},lanceur:{value:new qe(0,0,1,1)},autre:{value:new qe(0,0,1,1)},cadre:{value:new qe(0,0,1,1)},ecran:{value:new U(1,1)},hauteurs:{value:Array(7*qa).fill(0)},fenetres:{value:Array.from({length:qa},()=>new qe(0,1,.5,0))},visage:{value:null}},o=new x,s=i(Xa,Za,a,1e3);o.add(s),e.compile(o,t,n);let c=!0,l=new Map,u=new P;return{groupe:o,prepare:r=>{let a=ct[r],s=rt(r);if(!a||!s||l.has(r))return;let u=eo(512,e=>a.embleme(e)),d={ms:{value:0},pose:{value:0},reste:{value:0},demi:{value:new U(1,1)},cadre:{value:new qe(0,0,1,1)},embleme:{value:u}},f=i(Qa,$a(a.glsl),d,1001),p={mesh:f,u:d,visage:null};l.set(r,p),o.add(f),e.compile(f,t,n),e.initTexture(u),c=!0,new T().loadAsync(s).then(t=>{if(!o.parent)return;let n=1024,r=n/1.5/Math.max(t.width,t.height),i=t.width*r,a=t.height*r;p.visage=eo(n,e=>{e.imageSmoothingQuality=`high`,e.drawImage(t,(n-i)/2,n*5/6-a,i,a)}),e.initTexture(p.visage),c=!0}).catch(()=>{})},regle:(e,n,r,i,o)=>{let d=e&&l.get(e.dresseur);s.visible=c||!!e;for(let[t,n]of l)n.mesh.visible=c||n===d,n.u.reste.value=0,c&&n.visage&&!e&&(a.visage.value=n.visage);c=!1,a.nuit.value=a.support.value=a.portrait.value=0;for(let e of a.fenetres.value)e.w=0;if(!e)return!1;let f=Ya(e.ms),{hauteurs:p,fenetres:m}=Ja(e.ms),h=e.presence;a.taille.value.set(i,o),a.ms.value=e.ms,a.sens.value=e.camp?1:-1,a.ecran.value.set(...r),a.nuit.value=f.nuit*h,a.support.value=f.support*h,a.portrait.value=d?.visage?f.portrait*h:0,a.eclos.value=f.eclos,a.hauteurs.value=p,a.fenetres.value.forEach((e,t)=>e.set(...m.slice(4*t,4*t+4)).setW(e.w*h));let g=u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).elements,_=.5;if(a.dalle.value.set(g[0],g[8],g[4]*_+g[12],g[1],g[9],g[5]*_+g[13],g[3],g[11],g[7]*_+g[15]).invert(),[a.lanceur,a.autre].forEach((t,r)=>{let i=n[r?1-e.camp:e.camp];t.value.set(i.position.x,i.position.z,i.scale.x,i.scale.z)}),d){let{visage:t}=d,[n,r,s,c]=e.portrait;if(t){a.visage.value=t;let e=Math.max(s*i,c*o);a.cadre.value.set(n+s/2-e/i/2,r,e/i,e/o)}d.u.cadre.value.set(...e.symbole),d.u.demi.value.set(e.symbole[2]/2*i/o,e.symbole[3]),d.u.ms.value=e.ms,d.u.pose.value=f.pose,d.u.reste.value=e.ms>1200?f.reste*h:0}return!!d?.visage},dispose:()=>{for(let e of l.values())e.u.embleme.value.dispose(),e.visage?.dispose()}}}function no(e){let t=new x,n=[[-3.67,4.14],[-2.64,5.08],[2.64,5.08],[3.67,4.14],[4.28,4.1],[3.02,5.54],[-3.02,5.54],[-4.28,4.1]];e.plate(t,n,.076,.25,e.black,.055,.16),e.plate(t,n,.123,.07,e.violet,.024,.15);for(let n of[-1,1]){let r=[[2.9,4.46],[3.73,3.8],[5.49,3.88],[6.36,4.22],[8.6,4.49],[8.6,5.19],[6.19,4.92],[5.22,4.46],[3.91,4.4],[1.88,6.53],[1.16,6.53]].map(([e,t])=>[n*e,t]);e.plate(t,r,.145,.22,e.black,.068,.12),e.plate(t,r,.193,.079,e.silver,.031,.13),e.plate(t,r,.271,.086,e.pearl,.041,.15),e.plate(t,[[3.54,4.07],[3.86,3.98],[2.11,5.94],[1.93,5.94]].map(([e,t])=>[e*n,t]),.284,.042,e.silver,.008,.036),e.plate(t,Z(.43,.076,.044).map(([e,t])=>[e+n*4.68,t+4.73]),.164,.13,e.black,.022,.03),e.strip(t,n*4.68,.176,4.73,.54,0,!1,.034)}e.plate(t,Z(2.64,.183,.165).map(([e,t])=>[e,t+4.827]),.086,.16,e.black,.026,.057);for(let n of[-1.8,0,1.8])e.strip(t,n,.099,4.83,.43,0,!1,.032);e.plate(t,Z(11,7,.6),-.21,.42,e.dark,.08);let r=(n,r,i,a,o)=>e.plate(t,ft(r),i,.24,a,o,.23,ft(n)),i=e.violet.clone();i.color.setHex(5841260),r(0,.075,.015,i,.012),r(.098,.18,.067,e.black,.018),r(.21,.245,.09,e.silver,.008),r(.27,.44,.159,e.violet,.041),r(.48,.529,.172,e.black,.014),r(.59,1.32,.23,e.pearl,.079),r(1.405,1.59,.138,e.silver,.029),r(1.64,1.83,.083,e.black,.033),r(1.91,2.75,.12,e.dark,.062);let a=xt(G,1024,512,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,565);r.addColorStop(0,`#1c1e2a`),r.addColorStop(.65,`#181922`),r.addColorStop(1,`#0d0d14`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r of[-1,1])for(let i of[-1,1]){let a=t/2+r*410,o=n/2+i*222,s=e.createRadialGradient(a,o,0,a,o,120);s.addColorStop(0,`#ffffff20`),s.addColorStop(.44,`#ffffff0e`),s.addColorStop(1,`#ffffff00`),e.fillStyle=s,e.fillRect(0,0,t,n)}}),o=new me({color:328965,roughness:.55,metalness:.45,emissive:0xffffff,emissiveMap:a,envMapIntensity:.025});e.mesh(t,new Se(13,6.63).rotateX(-Math.PI/2),o,0,-.013);let s=e.soft(0xffffff,.085),c=e.soft(0xffffff,.14),l=e.soft(328970,.68,!1),u=e.unlit(6112135),d=xt(G,2048,512,(e,t,n)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,n);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#17142a`),r.addColorStop(.35,`#0a0912`),r.addColorStop(1,`#100d1e`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#8d78c014`;for(let r=0;r<t;r+=32)e.fillRect(r,0,1,n);for(let r=0;r<n;r+=32)e.fillRect(0,r,t,1);for(let[t,r,i]of[[250,190,`12`],[480,44,`0e`],[1420,260,`10`],[1730,50,`0c`]])e.fillStyle=`#d9d2ff`+i,e.beginPath(),e.moveTo(t+170,0),e.lineTo(t+170+r,0),e.lineTo(t+r,n),e.lineTo(t,n),e.fill()}),f=new pe({color:526349,roughness:.3,metalness:0,envMapIntensity:.35,emissive:0xffffff,emissiveMap:d,emissiveIntensity:.8,clearcoat:.6,clearcoatRoughness:.12}),p=e.unlit(0xa877f2),m=e.soft(9391615,.3),h=(n,r,i,a,o)=>{let s=new x;s.position.set(n,r,i),s.rotation.y=-o,t.add(s),e.plate(s,Z(a/2,.021,.017),0,.008,p,0,.006),e.wash(s,0,.006,0,a*1.9,.26,m)};for(let n of[-1,1]){let r=e=>[[-3.045+e*.6,3.05+e*.5],[3.045-e*.6,3.05+e*.5],[3.605-e,3.55+e*.4],[3.605-e,3.9],[3.09-e*.6,4.73-e],[-3.09+e*.6,4.73-e],[-3.605+e,3.9],[-3.605+e,3.55+e*.4]].map(([e,t])=>[e,t*n]);e.plate(t,r(0),.284,.36,e.black,.047,.094),e.plate(t,r(.025),.302,.051,e.silver,.014,.085),e.plate(t,r(.062),.309,.04,e.black,.01,.08),e.plate(t,r(.082),.314,.03,u,0,.076),e.plate(t,r(.094),.319,.03,e.black,0,.074);let i=new Le(Mt(r(.1),.074),5),a=i.attributes.position,o=i.attributes.uv;for(let e=0;e<a.count;e++)o.setXY(e,.5+a.getX(e)/7.2,(Math.abs(a.getY(e))-3.05)/1.68);e.mesh(t,i.rotateX(-Math.PI/2),f,0,.324);for(let r of[-2.7,0,2.7]){if(r)e.strip(t,r,.201,n*2.997,.39,0,!1,.032);else for(let e of[-1,1])h(e*.2,.225,n*2.997,.34,0);e.wash(t,r,.018,n*2.77,1.18,.88,s)}for(let r of[-1,1]){let i=r*n;e.strip(t,r*5.42,.155,n*2.55,.59,-i*.765,!1,.043),e.strip(t,r*6.37,.166,n*1.04,.49,Math.PI/2,!1,.035),e.strip(t,r*3.48,.285,n*3.39,.68,i*.714,!0,.044),h(r*3.21,.327,n*3.4,.34,i*.73),h(r*3.25,.327,n*4.24,.4,-i*1.016),e.strip(t,r*7.26,.248,n*1.46,.6,-i*.754,!0,.042),e.wash(t,r*7.26,.285,n*1.46,1.34,.38,c,-i*.754),e.wash(t,r*5.42,.235,n*2.55,1.85,.45,c,-i*.765),e.wash(t,r*3.48,.326,n*3.39,1.34,.38,c,i*.714),e.wash(t,r*6.92,.284,n*2.95,3.32,2.4,l),e.wash(t,r*5.12,.008,n*2.33,1.8,1.5,s),e.wash(t,r*6.17,.009,n*1.04,.79,1.3,s);let a=[[3.72,3.84],[4.9,3.84],[6.8,2.08],[7.87,1.14],[8.8,1.8],[8.8,4.68],[6.12,4.68],[5.41,4.21],[4.23,4.21]].map(([e,t])=>[e*r,t*n]);e.plate(t,a,.08,.28,e.black,.052,.11),e.plate(t,a,.133,.066,e.silver,.02,.1),e.plate(t,a,.174,.045,e.dark,.014,.085),e.plate(t,[[4.13,4.27],[4.92,4.27],[7.3,1.92],[8.65,1.05],[8.65,1.46],[7.59,2.18],[5.16,4.62],[4.38,4.62]].map(([e,t])=>[e*r,t*n]),.209,.09,e.violet,.025,.04),e.plate(t,[[5.16,4.49],[7.54,2.13],[8.7,1.49],[8.7,2.62],[6.68,4.66]].map(([e,t])=>[e*r,t*n]),.24,.09,e.pearl,.045,.095),e.strip(t,r*5.49,.258,n*3.905,.56,-i*.774,!1,.033),e.strip(t,r*7.665,.251,n*2.1,.52,-i*.79,!1,.028),n<0&&e.strip(t,r*4.73,.251,n*4.28,.61,0,!1,.042)}}return Ft(t),t}function ro(e){let t=e.soft(263178,.95,!1);return t.map=xt(G,128,128,e=>{e.shadowColor=`#fff`,e.shadowBlur=11,e.shadowOffsetX=256,e.fillRect(-244,12,104,104)}),t}function io(e,t,n){let r=new x;e.wash(r,0,-.003,.045,1.25,1.74,ro(e));let{positions:i,indices:a}=Ct[0],s=1.2918024,c=[],l=[];for(let e=0;e<i.length;e+=3){let[t,r,a]=i.slice(e,e+3);c.push(t/s,(a+.0037)*7,-r/s),l.push(.5+n*t/s,.5+n*r/1.8044223)}let u=[],d=[];for(let e=0;e<a.length;e+=3){let t=a.slice(e,e+3);(t.every(e=>i[e*3+2]>.0019)?u:d).push(...t)}let f=new pe({color:0xf2f2f6,map:t,roughness:.8,metalness:0,envMapIntensity:.3,clearcoat:.3,clearcoatRoughness:.4}),p=e.metal(0xbdb9c4,.85,0);p.userData.bord=!0;for(let[t,n]of[[u,f],[d,p]]){let i=new o;i.setAttribute(`position`,new y(c,3)),i.setAttribute(`uv`,new y(l,2)),i.setIndex(t),i.computeVertexNormals(),e.mesh(r,i,n)}return Ft(r),r}var ao=new d(8379640);function oo(e){let t=new x,n=new x,r=[],i=new x,a=new x,o=e.metal(4932960,.42,.72),s=e.soft(9404356,.34);s.map=xt(G,256,358,(e,t,n)=>{e.strokeStyle=`#fff`,e.lineWidth=2;for(let r of[0,1])for(let i of[0,1])e.save(),e.translate(r?t-16:16,i?n-16:16),e.scale(r?-1:1,i?-1:1),e.beginPath(),e.moveTo(0,26),e.lineTo(0,0),e.lineTo(26,0),e.stroke(),e.restore();e.globalAlpha=.6,e.fillStyle=`#fff`,e.fillRect(16,n/2-1,t-32,2),e.globalAlpha=1,e.clearRect(t/2-58,n/2-58,116,116),e.lineWidth=30;for(let r of[0,Math.PI])e.beginPath(),e.arc(t/2,n/2,40,r+.12,r+Math.PI-.12),e.stroke();e.beginPath(),e.arc(t/2,n/2,13,0,7),e.fill()});let c=xt(G,128,176,(e,t,n)=>{e.shadowColor=`#fff`,e.shadowBlur=9,e.strokeStyle=`#fff`,e.lineWidth=3,e.beginPath(),e.roundRect(13,13,t-26,n-26,8),e.stroke()});for(let l=0;l<X.rail.slots;l++){let u=(l-(X.rail.slots-1)/2)*X.rail.step,f=e=>e.map(([e,t])=>[e+u,t]);e.plate(a,f(Z(.572,.77,.055)),.347,.014,o,.006,.05,f(Z(.529,.727,.04))),e.wash(a,u,.329,0,1,X.rail.ratio,s);let p=new x;p.name=`logement-`+(l+1);let m=e.unlit(0x9f7ce0);e.plate(p,f(Z(.554,.752,.05)),.3545,.002,m,0,.048,f(Z(.538,.736,.042)));let h=e.soft(9397222,.42);h.map=c;let g=e.wash(p,u,.327,0,1.36,1.87,h),_=e.soft(8379640,0),v=e.wash(p,u,.326,0,2.1,2.7,_),y=e.soft(0xffffff,0),b=e.wash(p,u,.392,0,1.05,.3,y),S=e.soft(0xffffff,0),C=e.wash(i,u,.345,0,1.5,1.9,S),w=new d;v.visible=b.visible=C.visible=!1,r.push((e,t)=>{let n=e?.lueur??0;if(e&&t){let n=w.set(t).getHSL({h:0,s:0,l:0});w.setHSL(n.h,Math.min(1,n.s*1.6),.62).lerpColors(ao,w,e.type)}m.color.setHex(0x9f7ce0).lerp(w,n),h.color.setHex(9397222).lerp(w,n),h.opacity=.42+.58*n,g.position.y=n?.374:.327,v.visible=C.visible=n>0,_.color.copy(w),_.opacity=.55*n,S.color.copy(w),S.opacity=e?.62*n*e.type:0,b.visible=!!e&&e.lecture>0&&e.lecture<1,e&&b.visible&&(b.position.z=.7-1.4*e.lecture,y.color.copy(w),y.opacity=.8*Math.sin(Math.PI*e.lecture))}),t.add(p),e.plate(n,f(Z(.565,.5,.09)),.33,.004,e.unlit(3813462),0,.08),e.plate(n,f(Z(.556,.47,.085)),.334,.004,e.black,0,.08)}return Ft(a),Ft(n),n.add(i),t.add(a),{sockets:t,plaques:n,lumieres:r}}function so(e,t,n){let r=new x,i=new x;return io(e,n,t).children.forEach(t=>{let n=Array.from({length:X.rail.count},(e,n)=>t.geometry.clone().translate((n-1.5)*X.rail.step,0,0)),a=Ot(n),o=e.mesh(r,a,t.material);o.renderOrder=t.renderOrder,n.forEach(e=>e.dispose()),e.mesh(i,t.geometry.translate(-2.5*X.rail.step,0,0),t.material).renderOrder=t.renderOrder}),{group:r,tete:i}}function co(e,t,n){let r=e.geometry.attributes.position,i=r.count/X.rail.count,{base:a,done:o}=e.userData.base?e.userData:Object.assign(e.userData,{base:r.array.slice(),done:t.map(()=>0)});t.forEach((e,t)=>{if(e===o[t])return;o[t]=e;let s=(t-1.5)*X.rail.step,c=e<0?0:1+Dt.grow*e;for(let o=t*i;o<(t+1)*i;o++)r.setXYZ(o,s+(a[o*3]-s)*c,a[o*3+1]+n*e,a[o*3+2]*c);r.needsUpdate=!0})}function lo(e){let t=new x,n=new I({color:0xa5adff,transparent:!0,opacity:0,depthWrite:!1});for(let r of[.32,1.34,1.65])e.ring(t,r,.012,.007,n);for(let r of[-1,1])e.mesh(t,new i(5.89,.008,.017),n,3.27*r,.005),e.mesh(t,new i(.017,.008,1.25),n,0,.005,r*2.28);Ft(t);let r=e.soft(9275592,.4);return e.wash(t,0,.002,0,4.8,4.8,r),{g:t,lines:n,glow:r,ondes:[0,1].map(()=>{let n=e.ring(t,1,.013,.009,new I({color:0xb06bff,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n})}}var uo=.5;function fo(e,t,n,r){let i={value:new d(n)},a={value:new d(n).lerp(new d(0xffffff),.72)};e.onBeforeCompile=e=>{e.uniforms.front=t,e.uniforms.teinte=i,e.uniforms.blanc=r,e.uniforms.silhouette=a,e.vertexShader=`varying vec3 vMonde;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vMonde=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`uniform float front;uniform float blanc;uniform vec3 teinte;uniform vec3 silhouette;varying vec3 vMonde;
`+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
float avant=(vMonde.y-front)/${uo};
if(avant>fract(sin(dot(floor(vMonde*17.+.37),vec3(12.9898,78.233,37.719)))*43758.5453))discard;`).replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,teinte*1.35,.72*smoothstep(-.9,.7,avant));
outgoingLight=mix(outgoingLight,silhouette,blanc);
#include <opaque_fragment>`)}}var po=()=>new Promise(e=>setTimeout(e,12));async function mo(n){let[r,...a]=await qn(),o=n.getContext(`webgl2`,{antialias:!0,alpha:!0,powerPreference:`high-performance`});if(!o)throw Error(`WebGL 2 indisponible`);o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let s=new Xe({canvas:n,context:o,antialias:!0,alpha:!0});s.outputColorSpace=Ne,r.anisotropy=s.capabilities.getMaxAnisotropy(),s.shadowMap.enabled=!0,s.shadowMap.type=2,s.shadowMap.autoUpdate=!1,s.localClippingEnabled=!0;let c=new B,u=new be(20,1,.1,80);await po();let f=It(s);await po(),c.environment=f.texture;let p=Pt(),m=Pt(`showroom`),h=no(Pt(`chassis`));await po();let v=lo(m),y=pr(s.capabilities.getMaxAnisotropy());h.add(y.plan);let b=or(ft);h.add(b.groupe),await s.compileAsync(b.groupe,u,c),await po();let S=to(s,u,c);c.add(S.groupe),await po();let w=mi(s,c,u,13,6.63);h.add(w.plan),c.add(h,v.g,new C(0xffffff,4934746,.34));for(let[e,t,n,r,i]of[[-5,8,2,0xffffff,1.3],[4,5,-3,0xe6e4f0,.7],[0,2,6,0xeceaf2,.35]]){let a=new g(r,i);a.position.set(e,t,n),c.add(a),e<0&&(a.castShadow=!0,Object.assign(a.shadow.camera,{left:-13,right:13,bottom:-9,top:9,near:.1,far:28}),a.shadow.mapSize.set(2048,1536),a.shadow.bias=-15e-5,a.shadow.normalBias=.012)}for(let e of[-1,1])for(let t of[-1,1]){let n=new Ce(0xe4e0f0,1.1,3.8,2);n.position.set(e*5.28,1.09,t*2.81),c.add(n)}await po();let T=[-1,1].map((e,t)=>{let n=Jn(m,a[1-t]),i=Xn(p),o=Qn(m),{group:s,tete:l}=so(m,e,r),u=oo(m),d=new x,f=(e,t,n,r)=>m.plate(d,Z(e,t,.115),n,.055,r,.012,.034);f(.907,.367,.303,m.black),f(.881,.346,.326,m.silver),f(.853,.318,.349,m.dark),c.add(d),c.add(s,l,u.sockets,u.plaques);let h=new x;return h.name=t?`player`:`opponent`,o.name=`compagnon-`+h.name,h.position.set(...X.anchors[t?`player`:`opponent`]),c.add(n,i,o,h),{s:e,trainer:n,balls:i,socle:o,cards:s,tete:l,bay:u,counter:d,mount:h}}),E=new Map,ee=e=>Promise.all(T.map(async({trainer:{userData:t}},n)=>{let i=e[n]??``,o=at(i);if(t.nom===i)return!1;t.nom=i,S.prepare(i),o&&!E.has(i)&&E.set(i,Kn(o).then(e=>(e.anisotropy=r.anisotropy,s.initTexture(e),e)).catch(()=>null));let c=await E.get(i);return t.nom===i&&(t.face.map=c??a[1-n]),!0}));c.traverse(e=>{!e.isMesh||e.material.transparent||e.material.isMeshBasicMaterial||(e.castShadow=!0,e.receiveShadow=!e.material.userData.bord)}),await po();let O=T.map(()=>({nom:``,forme:``,corps:null,ombre:null,anneau:null,trainee:null,matieres:[],mixer:null,gestes:{},coupe:new xe(new W(0,-1,0),0),hauteur:0,sommet:0,couche:0,large:0,tete:0,fond:0,front:{value:1e3},blanc:{value:0},flotte:!1,pret:!1,vu:!1})),k=[null,null],te=[0xb78aec,4837871],ne=te.map(e=>{let t=document.createElement(`canvas`);t.width=1,t.height=128;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=n.createLinearGradient(0,0,0,128),i=new d(e).getStyle().slice(4,-1);for(let[e,t]of[[0,`rgba(${i},0)`],[.42,`rgba(${i},.5)`],[.5,`rgba(255,255,255,.95)`],[.58,`rgba(${i},.5)`],[1,`rgba(${i},0)`]])r.addColorStop(e,t);return n.fillStyle=r,n.fillRect(0,0,1,128),t}),re=xt(G,64,64,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`#fff`),n.addColorStop(.45,`#fffa`),n.addColorStop(1,`#fff0`),e.fillStyle=n,e.fillRect(0,0,t,t)}),A=xt(G,64,128,(e,t,n)=>{for(let[r,i,a]of[[.5,.34,1],[.2,.1,.7],[.8,.1,.7]]){let o=e.createLinearGradient(0,0,0,n);o.addColorStop(a<1?.35:0,`#fff0`),o.addColorStop(1,`#fff`),e.fillStyle=o,e.globalAlpha=a,e.beginPath(),e.moveTo(r*t,a<1?n*.35:0),e.lineTo((r+i/2)*t,n),e.lineTo((r-i/2)*t,n),e.fill()}}),ie=xt(G,128,128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`#fff`),r.addColorStop(.3,`#fffb`),r.addColorStop(1,`#fff0`),e.fillStyle=r,e.beginPath();for(let t=0;t<20;t++){let r=t%2?n*.24:n*(t%4?.62:1),i=t*Math.PI/10;e.lineTo(n+r*Math.cos(i),n+r*Math.sin(i))}e.fill()}),ae=xt(G,128,128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(.55,`#fff0`),r.addColorStop(.9,`#fffa`),r.addColorStop(.94,`#fff`),r.addColorStop(1,`#fff0`),e.fillStyle=r,e.fillRect(0,0,t,t)}),j=e=>{let t=new H(new He({map:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:2}));return t.visible=!1,c.add(t),t},oe=j(ie),se=j(ae),M=m.ring(c,1,.014,0,new I({transparent:!0,depthWrite:!1}));M.visible=!1;let ce=0,le=0,N=null,de=0,fe=[0,0],P=e=>{w.prepare(e.flat()),je.prepare(e)},pe=null,me=new Set,he=new i(.085,.085,.085),ge=new z,L=[0xffffff,0xccfffc,0xdce5fe,0xfaddfe,8846335],_e=te.map(e=>xt(G,128,128,(t,n)=>{let r=`#`+e.toString(16),i=`#`+new d(e).lerp(new d(0xffffff),.55).getHexString(),a=t.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);a.addColorStop(0,`#fff`),a.addColorStop(.3,`#fff`),a.addColorStop(.72,i),a.addColorStop(.93,r+`e6`),a.addColorStop(1,r+`00`),t.fillStyle=a,t.fillRect(0,0,n,n)})),R=new x,ve=j(re),ye=new H(new He({map:_e[0],transparent:!0,depthWrite:!1})),we=new D(he,new I,150);for(let e=0;e<150;e++)we.setColorAt(e,new d(L[e*7%5]));we.frustumCulled=!1,ve.visible=!0,R.visible=!1,R.add(ve,ye,we),c.add(R);let Te=new W,De=new d(0xffffff),Oe=0,ke=e=>e.traverse(e=>e.layers.set(1)),Ae=new F(new Se(9,7).rotateX(-Math.PI/2),new Fe({opacity:0,depthWrite:!1}));Ae.position.y=.004,Ae.receiveShadow=!0,c.add(Ae);for(let e of[Ae,oe,se,R,M])ke(e);c.traverse(e=>{e.isLight&&e.layers.enable(1)});let je=Fa(s,c,u,w.grain,1);s.compile(R,u,c);let Me=u.clone(),Pe=(e,t)=>{let n=0,r=0;for(let i=e;i&&i!==t;i=i.offsetParent)n+=i.offsetLeft,r+=i.offsetTop;return[n,r]},Le=(e,t,n,r)=>{let i=t.offsetWidth,a=t.offsetHeight,o=e.closest(`.arena`),s=e.offsetWidth,c=e.offsetHeight;o.style.setProperty(`--pose`,`0`);let[l,d]=Pe(e,t);o.style.removeProperty(`--pose`),Me.aspect=u.aspect,rt(Me,wt(0,r)),n.forEach((e,t)=>{e.set((l+(t%3?s:0))/i*2-1,1-(d+(t>1?c:0))/a*2,0).unproject(Me).sub(Me.position),e.multiplyScalar(-Me.position.y/e.y).add(Me.position)})},Re=[0,1].map(()=>({cle:``,coins:[0,1,2,3].map(()=>new W)})),ze=te.map(e=>{let t=ro(m),n=m.metal(new d(1118500).lerp(new d(e),.3).getHex(),.6,.1);n.transparent=!0;let r=new F(new Se(1,1).rotateX(-Math.PI/2),t),a=new F(new i(.01,.01,.01),n);return r.renderOrder=1,a.renderOrder=2,r.visible=a.visible=!1,t.opacity=n.opacity=.001,c.add(r,a),{cle:``,pret:!1,ruine:!1,duel:-1,ko:-1,coins:[0,1,2,3].map(()=>new W),l:1,h:1,ombre:r,corps:a}}),Be=performance.now(),V=!1,Ve=!1,Ue=0,We=e=>{for(let t of[e.corps,e.ombre,e.anneau,e.trainee])t&&(t.removeFromParent(),t!==e.corps&&t.geometry.dispose(),t.material?.dispose());for(let t of e.matieres)t.dispose()},Ge=e=>{let t=k[e];k[e]=null,t?.chargee.then(e=>e&&We(e))};function Ke(e,t){return T.forEach((n,r)=>{let i=t?.[0]===r&&Rn(t[1])?t[1]:e[r];if(k[r]&&k[r].nom!==i&&Ge(r),i!==e[r]&&!k[r]){let e={nom:i,fiche:null,chargee:U(r,i)};k[r]=e,e.chargee.then(t=>{e.fiche=t})}}),Promise.all(T.map(async(t,n)=>{let r=O[n],i=Rn(e[n])?e[n]:``,a=k[n]?.nom===i?k[n]:null;if(r.nom===i)return;r.nom=i,k[n]=null,a||(We(r),Object.assign(r,{forme:``,corps:null,ombre:null,anneau:null,trainee:null,mixer:null,gestes:{},matieres:[]}));let o=a?.fiche??await(a?a.chargee:i?U(n,i):null);r.nom!==i||V?o&&We(o):(a&&We(r),o?Object.assign(r,o):a&&Object.assign(r,{forme:``,corps:null,ombre:null,anneau:null,trainee:null,mixer:null,gestes:{},matieres:[]}))}))}async function U(n,r){let{mount:i}=T[n],a=await zn(r).catch(e=>console.warn(r+` : modèle 3D indisponible, sa carte reste affichée`,e));if(!a||V)return null;let o=new xe(new W(0,-1,0),0),s={value:1e3},c={value:0},u=a.entree,d=new x,{modele:f,mixer:p,clip:h,base:g,size:_,hauteur:v,tete:y,fond:b}=Hn(G,a),S=[];f.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.material=e.material.clone(),S.push(e.material),e.material.clippingPlanes=[o],e.material.clipShadows=!0,fo(e.material,s,te[n],c))}),d.add(f),d.rotation.set(0,n?Math.PI:0,0,`YXZ`),d.visible=!1;let C=new F(new l(.5,32),new I({color:0,map:re,transparent:!0,depthWrite:!1,opacity:X.pokemon.shadow[u.milieu]})),w=Math.max(_.x,_.z)*.8;C.rotation.x=-Math.PI/2,C.position.y=.01,C.scale.setScalar(w),C.userData.opacite=C.material.opacity;let E=m.ring(i,w*.62,.014,0,new I({color:te[n],transparent:!0,depthWrite:!1})),D=new F(new Se(1,1).rotateX(-Math.PI/2),new I({map:A,color:te[n],transparent:!0,depthWrite:!1,side:2,blending:2}));D.visible=!1,i.add(D),C.visible=E.visible=!1,i.add(d,C);for(let e of[d,C,E,D])ke(e);let ee={},O=Wn(a.animations.map(e=>e.name),u.milieu);for(let[n,r]of Object.entries({...Un,chute:O?[O]:[]}))ee[n]=r.flatMap(e=>a.animations.filter(t=>t.name===e)).map(n=>{let r=new e(`base`,-1,n.tracks.flatMap(e=>{let{nodeName:t,propertyName:n}=Ee.parseTrackName(e.name),r=Ee.findNode(g,t)?.[n];return r?[new e.constructor(e.name,[0],r.toArray())]:[]})),i=p.clipAction(t.makeClipAdditive(n.clone(),0,r));return i.setLoop(ue,1),i.clampWhenFinished=!0,i});return{forme:r,corps:d,ombre:C,anneau:E,trainee:D,matieres:S,mixer:p,gestes:ee,coupe:o,front:s,blanc:c,hauteur:v,sommet:v+_.y,couche:_.z,large:Math.max(_.x,_.z),tete:y,fond:b,flotte:!h,pret:!1}}let qe=``,Je=()=>{let e=n.closest(`.original`),t=e?.querySelector(`.pokemon-gl`);return{table:e,calque:t,toile:t?.getContext(`2d`)}},Ye=Je(),tt=()=>{Ye=Je();for(let e of ze)e.cle=``},K=new W;function rt(e,t){e.position.set(0,t.y,t.z),e.lookAt(0,0,0),e.fov=t.fov,e.updateProjectionMatrix(),e.projectionMatrix.elements[9]=t.center*2-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}function q(e,t,r,i,a=[],o=null,l={souffle:1,impulsion:null},d=null,f=null){let{table:p,calque:m,toile:g}=Ye,{width:x,height:C}=n.parentElement.getBoundingClientRect();if(!x||!C)return;e===0?Ve=!1:e===1&&(Ve=!0);let{camera:E,ondes:D,carte:ee,balayage:re,pokemon:A}=ot(e,Ve),ie=p??n.parentElement,ae=ie.offsetWidth,j=ie.offsetHeight,ue=Math.min(devicePixelRatio,2560/x,1440/C),P=Math.round(x*ue),F=Math.round(C*ue);(n.width!==P||n.height!==F)&&s.setSize(P,F,!1);let I=[!!f,!!f?.posees],he=[P,F,t,r,...I,...i].join(`/`);he!==qe&&(s.shadowMap.needsUpdate=!0,qe=he),u.aspect=x/C,rt(u,wt(E,x<C));let L=u.aspect*9/16,z=u.aspect<1,be=z?1.205:1;h.scale.set(L,1,be),v.lines.opacity=.58*E,v.glow.opacity=.31*E,v.g.scale.set(Math.min(L,1),1,Math.min(L,1)),y.regle(E,z,o,te,l,u),b.regle(l.finale??null),v.ondes.forEach((e,t)=>{e.visible=D[t]>0&&D[t]<1,e.scale.setScalar(.3+1.9*D[t]),e.material.opacity=.75*Math.sin(Math.PI*D[t])}),z?(K.set(.03+135/(ae||820),-.177,0).unproject(u),K.sub(u.position),v.g.position.copy(u.position).addScaledVector(K,-u.position.y/K.y)):(pe=e>0?pe??_t(O[0].corps?O[0].fond:0):null,v.g.position.set(0,0,(pe?.dalle??0)*v.g.scale.x)),c.children.forEach(e=>{e.isPointLight&&(e.position.x=Math.sign(e.position.x)*5.28*L)}),p&&(p.style.setProperty(`--pose`,String(E)),p.style.setProperty(`--carte`,String(ee)),p.style.setProperty(`--trainer-base`,(1-K.set(0,.5,z?.34:1.04).project(u).y)*50+`%`));for(let{s:e,trainer:n,balls:a,socle:o,cards:s,tete:c,bay:l,counter:d,mount:m}of T){m.position.set(...X.anchors[e>0?`player`:`opponent`]).multiplyScalar(v.g.scale.x).add(v.g.position),e<0&&!z&&(m.position.z+=(pe?.haut??0)*v.g.scale.x),m.position.y=X.epaisseur*E*v.g.scale.x,m.scale.setScalar(v.g.scale.x);let h=Math.min(L,1.06)*.947;n.position.set(-e*6.994*L,.24*(1-h),0),n.scale.set(Math.min(1.13,L),h,z?.315:h),a.scale.setScalar(h),o.scale.setScalar(h),a.position.set(-e*(e>0?6.38:6.64)*L,.26-.18*h,e*3.21*be),o.position.set(e*6.82*L,.26-.18*h,e*2.84*be);let g=e<0?`top`:`bottom`,{size:_,depth:y,plaque:b,plaqueZ:x,z:S}=mt(g,L,z),C=e*S,w=Dt.rise[g]*(z?.3:1);s.scale.set(_,1,_),s.position.set(0,.332,C),c.visible=I[Number(e>0)],c.scale.copy(s.scale),c.position.copy(s.position),e>0&&l.lumieres.forEach((e,t)=>{let n=f?.reconnues[t];e(n?Qe(n.ms):null,n?.couleur)}),l.sockets.scale.set(_,1,_),l.sockets.position.z=C,l.plaques.scale.set(_,1,b),l.plaques.position.z=e*x,d.visible=!z&&!!p,d.scale.x=L,d.position.set(-e*4.126*L,0,e*3.78);let T=e<0?t:r;s.children.forEach(t=>{t.visible=T>0;let n=i[e<0?0:1];co(t,t.material.transparent?n.map(e=>Math.min(e,0)):n,w),t.geometry.setDrawRange(0,t.geometry.attributes.position.count/X.rail.count*T)});{let{step:t,slots:n,height:r}=X.rail,i=K.set(-n*t*_/2,r,C).project(u).x,a=K.set(0,r,C-y*.5).project(u).y,o=K.set(0,r,C+y*.5).project(u).y,s=ie.style,c=(t,n)=>Math.abs(K.set(0,.334,e*t).project(u).y-K.set(0,.334,e*n).project(u).y)*j/2+`px`;s.setProperty(`--`+g+`-plaque`,c(x-b/2,x+b/2)),s.setProperty(`--`+g+`-plaque-gap`,c(x+b/2,S-y/2));let l=K.set(0,r,C).project(u).y;s.setProperty(`--`+g+`-rise`,(K.set(0,r+w,C).project(u).y-l)*j/2+`px`);let{x:f,y:p}=K.copy(d.position).setY(.35).project(u);s.setProperty(`--`+g+`-counter-width`,1.566*L/(n*t*_)*100+`%`),s.setProperty(`--`+g+`-counter-x`,(f-i)*50/-i+`%`),s.setProperty(`--`+g+`-counter-y`,(a-p)*100/(a-o)+`%`),s.setProperty(`--`+g+`-left`,(1+i)*50+`%`),s.setProperty(`--`+g+`-width`,-i*100+`%`),s.setProperty(`--`+g+`-y`,(1-a)*50+`%`),s.setProperty(`--`+g+`-height`,(a-o)*50+`%`)}}let xe=(e,t)=>a.find(n=>n.type===e&&n.sur[t])?.ms,Se=[null,null],Ce=X.epaisseur*E*v.g.scale.x;Ae.position.y=Ce+.004;let Ee=[],ke=1-Math.min(.92,(2.85-T[1].mount.position.z)*2/ze[1].h);p&&T.forEach(({mount:t},n)=>{let r=p.querySelector(`.duel-card.${n?`bottom`:`top`} > .aim-slot`),i=ze[n];if(i.corps.visible=i.ombre.visible=!i.pret,i.pret=!0,!r)return;let o=r.parentElement.style,s=r.querySelector(`:scope > .card`);if(s&&!it()&&Ba(s),E===0&&o.removeProperty(`--sur-dalle`),e===0){i.cle=``;return}let c=r.offsetWidth,l=r.offsetHeight,d=[ae,j,c,l,p.className].join(`/`);if(d!==i.cle){i.cle=d,Le(r,p,i.coins,z),i.l=(i.coins[1].x-i.coins[0].x+i.coins[2].x-i.coins[3].x)/2,i.h=i.coins[3].z-i.coins[0].z;let e=(parseFloat(getComputedStyle(r.firstElementChild).borderRadius)||0)/c*i.l,t=i.l/2,n=i.h/2,a=new Ie().moveTo(e-t,-n).lineTo(t-e,-n).quadraticCurveTo(t,-n,t,e-n).lineTo(t,n-e).quadraticCurveTo(t,n,t-e,n).lineTo(e-t,n).quadraticCurveTo(-t,n,-t,n-e).lineTo(-t,e-n).quadraticCurveTo(-t,-n,e-t,-n);i.corps.geometry.dispose(),i.corps.geometry=new _(a,{depth:1,bevelEnabled:!1,curveSegments:5}).rotateX(-Math.PI/2)}let f=1-ke*E,[m,h]=Pe(r,p),g=i.coins.map((e,n)=>(K.set(t.position.x+(n%3?i.l:-i.l)/2*f,Ce,t.position.z+(n>1?i.h:-i.h)/2*f),K.x=e.x+(K.x-e.x)*E,K.z=e.z+(K.z-e.z)*E,K.project(u),[(1+K.x)*ae/2,(1-K.y)*j/2]));if(Se[n]=g,E===0){je.regle(n,null);return}let y=m-r.offsetLeft,b=h-r.offsetTop;o.setProperty(`--sur-dalle`,Et(r.offsetLeft,r.offsetTop,c,l,g.map(([e,t])=>[e-y,t-b])));let x=a.find(e=>e.type===`ko`&&e.sur[n]),S=x?.ms,C=()=>je.carte(n,s.innerHTML+c,e=>Wa(s,e));s&&a[0]?.type===`duel_calcul`&&a[0].n!==i.duel&&(it()||C())&&(i.duel=a[0].n);let w=x?.coups?.[n],T=w&&Object.hasOwn(Sa,w)&&O[n].vu&&!it()&&(S>=880||s&&(i.ko===x.n?i.ruine:C()))?w:null,[D,ee]=T?Sa[T].cede:[380,450];i.ruine=!!T,r.toggleAttribute(`data-ruine`,i.ruine),i.ko=x?.n??-1,T&&r.classList.contains(`brise`)&&Ee.push({type:T,n:x.n,ms:S,vitesse:x.vitesse});let k=O[n].vu?S===void 0?1:it()?Number(S<300):1-pt(Math.min(1,Math.max(0,(S-D)/(ee-D)))):0,te=(i.coins[0].x+i.coins[1].x+i.coins[2].x+i.coins[3].x)/4,ne=(i.coins[0].z+i.coins[2].z)/2;i.corps.position.set(te+(t.position.x-te)*E,0,ne+(t.position.z-ne)*E),i.corps.scale.set(1-ke*E*E,Ce,1-ke*E*E),i.ombre.position.copy(i.corps.position).add(K.set(.04,.003,.075).multiplyScalar(v.g.scale.x)),i.ombre.scale.set(i.l*1.32,1,i.h*1.3).multiplyScalar(i.corps.scale.x),je.regle(n,T&&S<880?T:null,S,i.corps.position,Ce+.002,i.l*i.corps.scale.x,i.h*i.corps.scale.z),i.corps.material.opacity=k,i.ombre.material.opacity=.95*Math.min(1,E*2)*k,i.corps.visible=i.ombre.visible=k>0}),gt(Ee),p&&e>0&&!z&&Re.forEach((e,t)=>{let n=p.querySelector(`.avance > .recap-duel.${t?`bottom`:`top`}`);if(!n)return;let r=n.offsetWidth,i=n.offsetHeight,a=[ae,j,r,i,p.className].join(`/`);a!==e.cle&&(e.cle=a,Le(n,p,e.coins,z));let[o,s]=Pe(n,p);n.style.setProperty(`--sur-dalle`,Et(0,0,r,i,e.coins.map(e=>(K.copy(e).project(u),[(1+K.x)*ae/2-o,(1-K.y)*j/2-s]))))});let Me=performance.now(),Ne=Math.min(.1,(Me-Be)/1e3),B=it();Be=Me;let Fe=!1,V=d&&!B&&O[d.i].corps?d:null;!V||V.ms<V.sommet?Ue=0:O[V.i].forme!==V.vers&&O[V.i].nom===V.vers&&(Ue=V.ms-V.sommet);let H=V&&et(V.ms-Ue,V);for(let e of k){let t=e?.fiche;t&&(t.coupe.constant=0,t.corps.visible=!t.pret,t.pret=!0)}let He=u.position.z/u.position.y;K.set(0,1-2*X.pokemon.plafond,0).unproject(u).sub(u.position);let We=z?1e3:K.multiplyScalar(-u.position.y/K.y).z*-1-u.position.z,Ge=!R.visible;R.visible=!!H&&A>0&&H.coque>0&&H.jaillit<1;let Ke=Math.max(...O.map(e=>e.corps?e.sommet:0))+.2,U=a[0],W=U?.type===`duel_calcul`,Je=a.length>1?1e4:U?.ms??0;if((U?.n??0)!==ce&&(ce=U?.n??0,U&&!W&&N||(N=ci(U?.attaque),de=0),!U||W)){me.clear(),le=0;for(let e of O)Object.values(e.gestes).flat().forEach(e=>e.stop())}W&&A===1&&(le=Math.min(1,le+Ne/.5));let Xe=(e,t,n)=>{if(B||A===0||me.has(t+e))return;me.add(t+e);let{gestes:r}=O[e];for(let[e,i]of Object.entries(r))for(let r of i)e===t?(r.reset().play(),n&&r.setDuration(n)):r.stop()};if(O.forEach((e,t)=>{if(!e.corps)return;(A>0||e.corps.visible)&&(s.shadowMap.needsUpdate=!0);let n=xe(`ko`,t),r=xe(`survie`,t),i=n===void 0?null:bt(n),o=n===void 0&&!B?xe(`ko`,1-t):void 0,c=!!e.gestes.chute?.length,l=i?B?Number(n<300):i.reste:1,u=B||c?0:i?.chute??0;U&&(A===1||!W)&&Xe(t,`menace`),U&&!W&&Je>=280&&t!==U.gagnant&&Xe(t,`touche`),n!==void 0&&c&&Xe(t,`chute`,.62/a.at(-1).vitesse),o!==void 0&&o>=420&&Xe(t,`fete`);let d=A<1&&!Ve,f=A<1&&Ve;e.front.value=d?(A*(e.sommet+uo*2)-uo)*v.g.scale.x:1e3;let p=f?A*Ke:l*(c?e.sommet+.45:e.couche+.15);e.coupe.constant=(f?l>0:l<1)?p*v.g.scale.x:l>0?1e3:0,e.corps.visible=A>0&&l>0||!e.pret,e.ombre.visible=A>0&&l>0||!e.pret,e.pret=!0,e.ombre.material.opacity=e.ombre.userData.opacite*A*l;let m=f?A:l;e.anneau.visible=m>0&&m<1&&l>0,e.anneau.material.opacity=.9*Math.sin(Math.PI*m);let h=e.flotte&&!B?Math.sin(Me/2400*Math.PI*2):0;e.corps.position.y=e.hauteur+(e.hauteur?h*.04:0),e.corps.scale.y=1+(e.hauteur?0:h*.012),e.corps.scale.x=e.corps.scale.z=1,e.blanc.value=0;let g=U?.gagnant==null?`deux`:U.gagnant===t?`gagne`:`perd`,_=U&&!W&&!B?ut(Je,g,U.immunite):null,y=le*(_?Math.max(0,1-Je/110):1),b=O[1-t].corps?1:.45,x=$e(o??0),S=x.saut,C=t?1:.55,w=(_?.avance??0)*((_?.avance??0)<0?C:1)*b+.03*y+.16*S,E=(_?.portee??0)*b,D=r===void 0?0:B?1:Math.min(1,r/350)**2*(3-2*Math.min(1,r/350)),ee=(_?.sonne??0)*(1-D);e.corps.position.y-=e.hauteur*(.55*ee*(1-u)+u),e.corps.position.y+=.55*S;let k=.6*(B&&U&&!W&&g!==`gagne`?Number(Je>=280)*(1-D):ee),ne=T[t].mount,re=K.copy(T[1-t].mount.position).sub(ne.position).divideScalar(ne.scale.x),ie=Math.atan2(re.x,re.z),ae=t?Math.PI:0;if(e.corps.position.x=e.ombre.position.x=re.x*w,e.corps.position.z=e.ombre.position.z=re.z*w,e.corps.rotation.set((_?.tangage??0)*((_?.tangage??0)<0?C:1)*(1-D)*(1-u)+1.35*u-.18*S+.08*y,ae+(ie-ae)*Math.min(1,Math.max(0,w)/.3)+2*Math.PI*x.tour,(_?.roulis??0)*(1-D)),H&&V.i===t){let n=.42*H.hauteur;e.corps.position.y+=n,t||(e.corps.position.z+=X.pokemon.pente*n),e.corps.rotation.y+=H.tour,e.corps.scale.multiplyScalar(H.taille*(1-.6*H.boule)),e.blanc.value=H.blanc,e.ombre.material.opacity*=1-.45*H.hauteur}A>0&&(e.mixer?.update(B?0:d?Ne*A:Ne),Fe||=!B||!!U&&!W&&Je<280||!!i&&n<300);let j=t?1e3:(We+ne.position.z-He*ne.position.y)/ne.scale.z;if(!t&&e.corps.visible){let t=Math.max(0,e.tete-j);e.corps.position.z+=t,e.ombre.position.z+=t,e.corps.updateWorldMatrix(!0,!0);let n=Math.max(0,Vn(e.corps,He)-We)/ne.scale.z;e.corps.position.z+=n,e.ombre.position.z+=n}if(R.visible&&V.i===t){let{coque:n,jaillit:r,boule:i,eclat:a}=H,o=Ge||n<.3?1:1-Math.exp(-11*Ne);Oe+=(Math.max(e.large,e.sommet-e.hauteur)*.35-Oe)*o,Te.copy(e.corps.position).setY(e.corps.position.y+(e.sommet-e.hauteur)/2*H.taille);let s=Math.max(0,He*Te.y-Te.z+Oe*Math.hypot(1,He)-j);Te.z+=s,e.corps.position.z+=s*i,e.ombre.position.z+=s*i,R.parent!==T[t].mount&&T[t].mount.add(R),R.position.lerp(Te,o),ye.material.map=_e[t],ye.material.opacity=i,ye.scale.setScalar(Oe*2.1*(.6+.4*Math.max(i,Number(r>0))+.25*r)),ve.material.color.setHex(te[t]),ve.material.opacity=.4*a,we.material.color.setHex(te[t]).lerp(De,.68),ve.scale.setScalar(Oe*4);for(let e=0;e<150;e++){let t=1-2*(e+.5)/150,i=e*2.39996+.5*H.tour,a=Math.sqrt(1-t*t),o=e*37%150/150,s=pt(Math.min(1,Math.max(0,(n-.45*o)/.55))),c=Oe*(r>0?1+(.5+o)*(1-(1-r)**2):1+.9*(1-s)),l=R.position.y+t*c,u=R.position.z+Math.sin(i)*a*c,d=Math.max(0,He*(l+.05)-j-u);ge.position.set(Math.cos(i)*a*c,t*c,u+d-R.position.z),ge.rotation.set(e,i,0),ge.scale.setScalar((.7+.6*o)*(r>0?(1-r)**1.5:s)*Math.max(0,1-7*d)),ge.updateMatrix(),we.setMatrixAt(e,ge.matrix)}we.instanceMatrix.needsUpdate=!0}let oe=(e.sommet-e.hauteur)/2*Math.sin(1.35*u)*(t?-1:1);e.ombre.position.z+=oe,e.anneau.position.set(e.ombre.position.x,Math.max(.012,p),e.ombre.position.z);for(let t of e.matieres)t.color.setScalar(1+1.2*(_?.coup??0)-k),t.emissiveIntensity=1-k;if(e.trainee.visible=A>0&&!!_?.trace,_?.trace){let t=(E-.32)/2;e.trainee.position.set(re.x*t,(e.hauteur+e.sommet)/2,re.z*t),e.trainee.rotation.y=ie,e.trainee.scale.set(1,1,(E+.32)*Math.hypot(re.x,re.z)),e.trainee.material.opacity=.75*_.trace}}),U&&N){let t=st(U,de);W&&(de=Math.max(0,t));let n=Ve?pt(Math.min(1,Math.max(0,(e-.4)/.6))):Math.min(1,e*3),r=W?0:U.ms/U.vitesse-U.duree-(a[1]?a[1].ms/a[1].vitesse:0),i=a.find(e=>e.type===`ko`||e.type===`survie`),o=Math.max(...[0,1].map(e=>vt(xe(`ko`,e),xe(`survie`,e),r,i&&i.duree*i.vitesse))),s=dt(t,U.gagnant,U.immunite,o,B),c=B?3:Me/1e3%1e3;Ze(N,e=>{let r=dt(W?Math.max(t,Math.min(nt.choc-280,t+e*1e3*U.vif)):t+e*1e3*U.vif,U.gagnant,U.immunite,o,B);return{fige:B,heurt:r.heurt,fentes:Math.max(0,...N.map((e,t)=>e===`Normal`&&!B?ei(t,r):0)),etoile:N.some((e,t)=>e===`Fairy`&&!B&&$r(t,r)),coupes:N.flatMap((t,n)=>t===`Steel`&&!B?Qr(n,c+e,r):[]),anneaux:Math.max(0,...N.map((e,t)=>e===`Psychic`&&!B?Rr(t,r):0)),force:r.force.map((e,t)=>e*r.energie[t]*n),masse:r.force.map((e,t)=>e*n*r.course[t]*(1+(t?-1:1)*r.victoire)/2),eclairs:N.flatMap((t,n)=>t===`Electric`&&!B?vr(c+e,n,r):[]),cretes:N.flatMap((t,n)=>t===`Water`&&!B?oi(w.lis,Math.abs(T[0].mount.position.z-T[1].mount.position.z)/2,c+e,n,r):[]),cloques:N.flatMap((t,n)=>t===`Poison`&&!B?Gr(n,c+e,r):[]),lames:N.flatMap((t,n)=>t===`Flying`&&!B?Wr(n,c+e,r):[]),pics:N.flatMap((e,t)=>(e===`Ice`||e===`Ground`)&&!B?Mr(t,r,T.map(e=>e.mount.position),6.63*be/2).map(t=>({...t,type:e})):[])}},W||B?null:(nt.choc-t)/1e3/U.vif),s.force.forEach((e,t)=>{fe[t]+=(e*n-fe[t])*(1-Math.exp(-Ne/.035)),s.force[t]=fe[t]});let l=1-ke*E;w.regle(N,s,T.map(e=>e.mount.position),[ze[1].l*l,ze[1].h*l],6.63*be,c),v.lines.opacity*=1-Math.min(1,2.5*Math.max(...fe)),Fe||=W||fe.some(e=>e>.004)}else fe.fill(0),Ze(null),w.regle(null,null,[],[1,1],1,0);let G=!!U&&!W&&!B&&A>0&&O.every(e=>e.corps),tt=U?.gagnant??null,at=G?Math.min(1,(Je-280)/420):1,q=v.g.scale.x;if(oe.visible=M.visible=at>=0&&at<1,oe.visible){let e=tt===null?0:1-tt,t=1-(1-at)**3;M.position.copy(T[e].mount.position).lerp(T[1-e].mount.position,tt===null?.5:U.immunite?.72:.22),oe.position.copy(M.position).setY(.75*q),oe.scale.setScalar((.7+1.3*t)*q),M.scale.setScalar((.3+1.2*t)*q);for(let e of[oe,M])e.material.color.setHex(tt===null?0xcdbcff:te[tt]);oe.material.opacity=.85*(1-at)**2,M.material.opacity=.85*(1-at)}let ct=O.findIndex((e,t)=>e.corps&&xe(`ko`,t)===void 0&&xe(`ko`,1-t)!==void 0),lt=ct<0||B||A===0?0:$e(xe(`ko`,1-ct)).onde;if(lt>0&&lt<1&&(M.visible=!0,M.position.copy(T[ct].mount.position),M.scale.setScalar((.35+.95*(1-(1-lt)**3))*q),M.material.color.setHex(te[ct]),M.material.opacity=.85*(1-lt)),se.visible=G&&tt!==null&&U.immunite&&Je<880,se.visible){let e=O[tt];e.corps.getWorldPosition(se.position),se.position.y+=(e.sommet-e.hauteur)/2*q,se.scale.setScalar(2*q),se.material.color.setHex(te[tt]),se.material.opacity=.8*Math.min(1,Math.max(0,1-(280-Je)/90))*Math.min(1,(880-Je)/450)}p&&(p.dataset.pokemon3d=O.map((t,n)=>(t.vu=!!t.corps||t.vu&&e>0)?n?`bottom`:`top`:``).join(` `).trim()),O.forEach((e,t)=>{let n=xe(`ko`,t);p?.style.setProperty(t?`--reste-bas`:`--reste-haut`,String(e.vu&&n!==void 0&&B?Number(n<300):Number(!(n!==void 0&&ze[t].ruine))))});let ft=re>0&&re<1,ht=A>0||ft||O.some(e=>e.corps?.visible);if(m&&g&&(ht||m.width>1)){if(!ht)m.width=m.height=1;else{let[e,t,r,i]=z?[0,0,P,F]:[.27*P,.12*F,.46*P,.7*F].map(Math.round);(m.width!==P||m.height!==F)&&(m.width=P,m.height=F),Ae.material.opacity=.42*A,u.layers.set(1),s.setClearAlpha(0),s.setScissor(e/s.getPixelRatio(),(F-t-i)/s.getPixelRatio(),r/s.getPixelRatio(),i/s.getPixelRatio()),s.setScissorTest(!0),s.render(c,u),g.clearRect(e,t,r,i),g.drawImage(n,e,t,r,i,e,t,r,i),s.setScissorTest(!1),ft&&O.forEach((e,t)=>{let n=P/ae,r=Se[t];if(!e.corps||!r)return;let i=r[0][1],a=r[3][1],o=i+(a-i)*(1.3-1.6*re),s=(a-i)*.3;g.save(),g.scale(n,n),g.beginPath(),g.moveTo((r[0][0]+r[1][0])/2,i);for(let e of[1,2,3,0])g.arcTo(...r[e],...r[(e+1)%4],11);g.closePath(),g.clip(),g.drawImage(ne[t],r[3][0],o-s,r[2][0]-r[3][0],s*2),g.restore()}),u.layers.set(0),s.shadowMap.needsUpdate=!0}}return!m&&O.some(e=>e.corps?.visible)&&(u.layers.set(1),s.render(c,u),u.layers.set(0),s.shadowMap.needsUpdate=!0),w.peint(),p?.toggleAttribute(`data-ultime-gl`,S.regle(l.ultime??null,T.map(e=>e.trainer),[6.5*L,3.315*be],P,F)),je.chauffe(),s.setClearAlpha(1),s.render(c,u),Fe}function ct(){Ze(null),gt([]),V=!0,k.forEach((e,t)=>Ge(t)),Bn();let e=new Set(a);E.forEach(e=>e.then(e=>e?.dispose())),c.traverse(t=>{if(t.isMesh||t.isSprite){e.add(t.geometry),e.add(t.material);for(let n of Object.values(t.material))n?.isTexture&&e.add(n)}}),c.traverse(e=>e.shadow?.dispose()),e.forEach(e=>e.dispose()),w.dispose(),je.dispose(),S.dispose(),f.dispose(),s.dispose()}let lt=new Set,ht=[];c.traverse(e=>{e.material&&!lt.has(e.material)&&(lt.add(e.material),ht.push(e))});for(let e of ht)await s.compileAsync(e,u,c);return{draw:q,dispose:ct,pokemon:Ke,elements:P,dresseurs:ee,loger:tt}}export{mo as createStation};