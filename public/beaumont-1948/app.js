/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=1e3,r=1001,i=1002,a=1003,o=1006,s=1008,c=1009,l=1014,u=1015,d=1016,f=1023,p=1030,m=2300,h=2301,g=2302,_=2400,v=2401,y=2402,b=`srgb`,x=`srgb-linear`,S=`linear`,C=`srgb`,w=7680,T=35044,E=2e3;var D=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}};const O=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);let k=1234567;const A=Math.PI/180,j=180/Math.PI;function M(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,r=4294967295*Math.random()|0;return(O[255&e]+O[e>>8&255]+O[e>>16&255]+O[e>>24&255]+`-`+O[255&t]+O[t>>8&255]+`-`+O[t>>16&15|64]+O[t>>24&255]+`-`+O[63&n|128]+O[n>>8&255]+`-`+O[n>>16&255]+O[n>>24&255]+O[255&r]+O[r>>8&255]+O[r>>16&255]+O[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function ee(e,t){return(e%t+t)%t}function te(e,t,n){return(1-n)*e+n*t}function P(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function F(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error(`Invalid component type.`)}}const ne={DEG2RAD:A,RAD2DEG:j,generateUUID:M,clamp:N,euclideanModulo:ee,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:te,damp:function(e,t,n,r){return te(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ee(e,2*t)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(6*e-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(k=e);let t=k+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*A},radToDeg:function(e){return e*j},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:F,denormalize:P};var I=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},L=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(re.makeScale(e,t)),this}rotate(e){return this.premultiply(re.makeRotation(-e)),this}translate(e,t){return this.premultiply(re.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};const re=new L;function ie(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ae(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function oe(){let e=ae(`canvas`);return e.style.display=`block`,e}const se={};function ce(e){e in se||(se[e]=!0,console.warn(e))}const R={enabled:!0,workingColorSpace:x,spaces:{},convert:function(e,t,n){return!1!==this.enabled&&t!==n&&t&&n&&(this.spaces[t].transfer===`srgb`&&(e.r=le(e.r),e.g=le(e.g),e.b=le(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ue(e.r),e.g=ue(e.g),e.b=ue(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?S:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function le(e){return e<.04045?.0773993808*e:(.9478672986*e+.0521327014)**2.4}function ue(e){return e<.0031308?12.92*e:1.055*e**.41666-.055}const de=[.64,.33,.3,.6,.15,.06],fe=[.2126,.7152,.0722],pe=[.3127,.329],me=new L().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),he=new L().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);let ge;R.define({[x]:{primaries:de,whitePoint:pe,transfer:S,toXYZ:me,fromXYZ:he,luminanceCoefficients:fe,workingColorSpaceConfig:{unpackColorSpace:b},outputColorSpaceConfig:{drawingBufferColorSpace:b}},[b]:{primaries:de,whitePoint:pe,transfer:C,toXYZ:me,fromXYZ:he,luminanceCoefficients:fe,outputColorSpaceConfig:{drawingBufferColorSpace:b}}});var z=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ge===void 0&&(ge=ae(`canvas`)),ge.width=e.width,ge.height=e.height;let n=ge.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ge}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ae(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=255*le(i[e]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(255*le(t[e]/255)):t[e]=le(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let _e=0;var B=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_e++}),this.uuid=M(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){!0===e&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ve(r[t].image)):e.push(ve(r[t]))}else e=ve(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?z.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}let ye=0;var be=class e extends D{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=1001,i=1001,a=1006,o=1008,s=1023,c=1009,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ye++}),this.uuid=M(),this.name=``,this.source=new B(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new L,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){!0===e&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){!0===e&&this.pmremVersion++}};be.DEFAULT_IMAGE=null,be.DEFAULT_MAPPING=300,be.DEFAULT_ANISOTROPY=1;var xe=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Se=class extends D{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xe(0,0,e,t),this.scissorTest=!1,this.viewport=new xe(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new be(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new B(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ce=class extends Se{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},we=class extends be{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Te=class extends be{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ee=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)return e[t+0]=s,e[t+1]=c,e[t+2]=l,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=m);if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return!0===t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oe.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oe.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return De.copy(this).projectOnVector(e),this.sub(De)}reflect(e){return this.sub(De.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const De=new V,Oe=new Ee;var ke=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(je.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(je.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=je.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(!0===t&&r!==void 0&&!0!==e.isInstancedMesh)for(let t=0,n=r.count;t<n;t++)!0===e.isMesh?e.getVertexPosition(t,je):je.fromBufferAttribute(r,t),je.applyMatrix4(e.matrixWorld),this.expandByPoint(je);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Me.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Me.copy(e.boundingBox)),Me.applyMatrix4(e.matrixWorld),this.union(Me)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,je),je.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(H),ze.subVectors(this.max,H),Ne.subVectors(e.a,H),Pe.subVectors(e.b,H),Fe.subVectors(e.c,H),Ie.subVectors(Pe,Ne),Le.subVectors(Fe,Pe),Re.subVectors(Ne,Fe);let t=[0,-Ie.z,Ie.y,0,-Le.z,Le.y,0,-Re.z,Re.y,Ie.z,0,-Ie.x,Le.z,0,-Le.x,Re.z,0,-Re.x,-Ie.y,Ie.x,0,-Le.y,Le.x,0,-Re.y,Re.x,0];return!!He(t,Ne,Pe,Fe,ze)&&(t=[1,0,0,0,1,0,0,0,1],!!He(t,Ne,Pe,Fe,ze)&&(Be.crossVectors(Ie,Le),t=[Be.x,Be.y,Be.z],He(t,Ne,Pe,Fe,ze)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,je).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(je).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ae[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ae[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ae[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ae[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ae[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ae[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ae[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ae[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ae)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};const Ae=[new V,new V,new V,new V,new V,new V,new V,new V],je=new V,Me=new ke,Ne=new V,Pe=new V,Fe=new V,Ie=new V,Le=new V,Re=new V,H=new V,ze=new V,Be=new V,Ve=new V;function He(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ve.fromArray(e,a);let o=i.x*Math.abs(Ve.x)+i.y*Math.abs(Ve.y)+i.z*Math.abs(Ve.z),s=t.dot(Ve),c=n.dot(Ve),l=r.dot(Ve);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}const Ue=new ke,We=new V,Ge=new V;var Ke=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ue.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;We.subVectors(e,this.center);let t=We.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=.5*(e-this.radius);this.center.addScaledVector(We,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(!0===this.center.equals(e.center)?this.radius=Math.max(this.radius,e.radius):(Ge.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(We.copy(e.center).add(Ge)),this.expandByPoint(We.copy(e.center).sub(Ge))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};const qe=new V,Je=new V,Ye=new V,Xe=new V,Ze=new V,Qe=new V,$e=new V;var et=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qe)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qe.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qe.copy(this.origin).addScaledVector(this.direction,t),qe.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Je.copy(e).add(t).multiplyScalar(.5),Ye.copy(t).sub(e).normalize(),Xe.copy(this.origin).sub(Je);let i=.5*e.distanceTo(t),a=-this.direction.dot(Ye),o=Xe.dot(this.direction),s=-Xe.dot(Ye),c=Xe.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Je).addScaledVector(Ye,d),f}intersectSphere(e,t){qe.subVectors(e.center,this.origin);let n=qe.dot(this.direction),r=qe.dot(qe)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r?null:((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r?null:((o>n||n!=n)&&(n=o),(s<r||r!=r)&&(r=s),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,qe)!==null}intersectTriangle(e,t,n,r,i){Ze.subVectors(t,e),Qe.subVectors(n,e),$e.crossVectors(Ze,Qe);let a,o=this.direction.dot($e);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Xe.subVectors(this.origin,e);let s=a*this.direction.dot(Qe.crossVectors(Xe,Qe));if(s<0)return null;let c=a*this.direction.dot(Ze.cross(Xe));if(c<0||s+c>o)return null;let l=-a*Xe.dot($e);return l<0?null:this.at(l/o,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},U=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/tt.setFromMatrixColumn(e,0).length(),i=1/tt.setFromMatrixColumn(e,1).length(),a=1/tt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rt,e,it)}lookAt(e,t,n){let r=this.elements;return st.subVectors(e,t),st.lengthSq()===0&&(st.z=1),st.normalize(),at.crossVectors(n,st),at.lengthSq()===0&&(Math.abs(n.z)===1?st.x+=1e-4:st.z+=1e-4,st.normalize(),at.crossVectors(n,st)),at.normalize(),ot.crossVectors(st,at),r[0]=at.x,r[4]=ot.x,r[8]=st.x,r[1]=at.y,r[5]=ot.y,r[9]=st.y,r[2]=at.z,r[6]=ot.z,r[10]=st.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+e[7]*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+e[11]*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+e[15]*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=tt.set(r[0],r[1],r[2]).length(),a=tt.set(r[4],r[5],r[6]).length(),o=tt.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],nt.copy(this);let s=1/i,c=1/a,l=1/o;return nt.elements[0]*=s,nt.elements[1]*=s,nt.elements[2]*=s,nt.elements[4]*=c,nt.elements[5]*=c,nt.elements[6]*=c,nt.elements[8]*=l,nt.elements[9]*=l,nt.elements[10]*=l,t.setFromRotationMatrix(nt),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=2e3){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else{if(o!==2001)throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);f=-a/(a-i),p=-a*i/(a-i)}return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else{if(o!==2001)throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);p=i*u,m=-1*u}return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};const tt=new V,nt=new U,rt=new V(0,0,0),it=new V(1,1,1),at=new V,ot=new V,st=new V,ct=new U,lt=new Ee;var ut=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,!0===n&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ct.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ct,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lt.setFromEuler(this),this.setFromQuaternion(lt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ut.DEFAULT_ORDER=`XYZ`;var dt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}};let ft=0;const pt=new V,mt=new Ee,ht=new U,gt=new V,_t=new V,vt=new V,yt=new Ee,bt=new V(1,0,0),xt=new V(0,1,0),St=new V(0,0,1),Ct={type:`added`},wt={type:`removed`},Tt={type:`childadded`,child:null},Et={type:`childremoved`,child:null};var Dt=class e extends D{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ft++}),this.uuid=M(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ut,r=new Ee,i=new V(1,1,1);n._onChange((function(){r.setFromEuler(n,!1)})),r._onChange((function(){n.setFromQuaternion(r,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new L}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mt.setFromAxisAngle(e,t),this.quaternion.multiply(mt),this}rotateOnWorldAxis(e,t){return mt.setFromAxisAngle(e,t),this.quaternion.premultiply(mt),this}rotateX(e){return this.rotateOnAxis(bt,e)}rotateY(e){return this.rotateOnAxis(xt,e)}rotateZ(e){return this.rotateOnAxis(St,e)}translateOnAxis(e,t){return pt.copy(e).applyQuaternion(this.quaternion),this.position.add(pt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bt,e)}translateY(e){return this.translateOnAxis(xt,e)}translateZ(e){return this.translateOnAxis(St,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ht.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gt.copy(e):gt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_t.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ht.lookAt(_t,gt,this.up):ht.lookAt(gt,_t,this.up),this.quaternion.setFromRotationMatrix(ht),r&&(ht.extractRotation(r.matrixWorld),mt.setFromRotationMatrix(ht),this.quaternion.premultiply(mt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ct),Tt.child=e,this.dispatchEvent(Tt),Tt.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wt),Et.child=e,this.dispatchEvent(Et),Et.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ht.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ht.multiply(e.parent.matrixWorld)),e.applyMatrix4(ht),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ct),Tt.child=e,this.dispatchEvent(Tt),Tt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_t,e,vt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_t,yt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(!1===this.visible)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(!0===e&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),!0===t){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),!0===this.castShadow&&(r.castShadow=!0),!0===this.receiveShadow&&(r.receiveShadow=!0),!1===this.visible&&(r.visible=!1),!1===this.frustumCulled&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),!0===t)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Dt.DEFAULT_UP=new V(0,1,0),Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ot=new V,kt=new V,At=new V,jt=new V,Mt=new V,Nt=new V,Pt=new V,Ft=new V,It=new V,Lt=new V,Rt=new xe,zt=new xe,Bt=new xe;var Vt=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ot.subVectors(e,t),r.cross(Ot);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ot.subVectors(r,t),kt.subVectors(n,t),At.subVectors(e,t);let a=Ot.dot(Ot),o=Ot.dot(kt),s=Ot.dot(At),c=kt.dot(kt),l=kt.dot(At),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,jt)!==null&&jt.x>=0&&jt.y>=0&&jt.x+jt.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,jt)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,jt.x),s.addScaledVector(a,jt.y),s.addScaledVector(o,jt.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Rt.setScalar(0),zt.setScalar(0),Bt.setScalar(0),Rt.fromBufferAttribute(e,t),zt.fromBufferAttribute(e,n),Bt.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Rt,i.x),a.addScaledVector(zt,i.y),a.addScaledVector(Bt,i.z),a}static isFrontFacing(e,t,n,r){return Ot.subVectors(n,t),kt.subVectors(e,t),Ot.cross(kt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ot.subVectors(this.c,this.b),kt.subVectors(this.a,this.b),.5*Ot.cross(kt).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Mt.subVectors(r,n),Nt.subVectors(i,n),Ft.subVectors(e,n);let s=Mt.dot(Ft),c=Nt.dot(Ft);if(s<=0&&c<=0)return t.copy(n);It.subVectors(e,r);let l=Mt.dot(It),u=Nt.dot(It);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Mt,a);Lt.subVectors(e,i);let f=Mt.dot(Lt),p=Nt.dot(Lt);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Nt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Pt.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Pt,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Mt,a).addScaledVector(Nt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};const Ht={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ut={h:0,s:0,l:0},Wt={h:0,s:0,l:0};function Gt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+6*(t-e)*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=b){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,R.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=R.workingColorSpace){return this.r=e,this.g=t,this.b=n,R.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=R.workingColorSpace){if(e=ee(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Gt(i,r,e+1/3),this.g=Gt(i,r,e),this.b=Gt(i,r,e-1/3)}return R.toWorkingColorSpace(this,r),this}setStyle(e,t=b){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=b){let n=Ht[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=le(e.r),this.g=le(e.g),this.b=le(e.b),this}copyLinearToSRGB(e){return this.r=ue(e.r),this.g=ue(e.g),this.b=ue(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=b){return R.fromWorkingColorSpace(Kt.copy(this),e),65536*Math.round(N(255*Kt.r,0,255))+256*Math.round(N(255*Kt.g,0,255))+Math.round(N(255*Kt.b,0,255))}getHexString(e=b){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=R.workingColorSpace){R.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,r=Kt.g,i=Kt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=R.workingColorSpace){return R.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=b){R.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,r=Kt.b;return e===`srgb`?`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ut),this.setHSL(Ut.h+e,Ut.s+t,Ut.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ut),e.getHSL(Wt);let n=te(Ut.h,Wt.h,t),r=te(Ut.s,Wt.s,t),i=te(Ut.l,Wt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const Kt=new W;W.NAMES=Ht;let qt=0;var Jt=class extends D{static get type(){return`Material`}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=M(),this.name=``,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=w,this.stencilZFail=w,this.stencilZPass=w,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){!0===e&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},Yt=class extends Jt{static get type(){return`MeshBasicMaterial`}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};Xt();function Xt(){let e=/* @__PURE__ */ new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=/* @__PURE__ */ new Uint32Array(512),i=/* @__PURE__ */ new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[256|e]=32768,i[e]=24,i[256|e]=24):t<-14?(r[e]=1024>>-t-14,r[256|e]=1024>>-t-14|32768,i[e]=-t-1,i[256|e]=-t-1):t<=15?(r[e]=t+15<<10,r[256|e]=t+15<<10|32768,i[e]=13,i[256|e]=13):t<128?(r[e]=31744,r[256|e]=64512,i[e]=24,i[256|e]=24):(r[e]=31744,r[256|e]=64512,i[e]=13,i[256|e]=13)}let a=/* @__PURE__ */ new Uint32Array(2048),o=/* @__PURE__ */ new Uint32Array(64),s=/* @__PURE__ */ new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(8388608&t);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}const Zt=new V,Qt=new I;var $t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=T,this.updateRanges=[],this.gpuType=u,this.version=0}onUploadCallback(){}set needsUpdate(e){!0===e&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXY(t,Qt.x,Qt.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=P(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=F(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=P(t,this.array)),t}setX(e,t){return this.normalized&&(t=F(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=P(t,this.array)),t}setY(e,t){return this.normalized&&(t=F(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=P(t,this.array)),t}setZ(e,t){return this.normalized&&(t=F(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=P(t,this.array)),t}setW(e,t){return this.normalized&&(t=F(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=F(t,this.array),n=F(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=F(t,this.array),n=F(n,this.array),r=F(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=F(t,this.array),n=F(n,this.array),r=F(r,this.array),i=F(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},en=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tn=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}};let nn=0;const rn=new U,an=new Dt,on=new V,sn=new ke,cn=new ke,ln=new V;var un=class e extends D{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nn++}),this.uuid=M(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ie(e)?tn:en)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new L().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return an.lookAt(e),an.updateMatrix(),this.applyMatrix4(an.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{for(let n=0,r=t.count;n<r;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),void this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sn.setFromBufferAttribute(n),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),void this.boundingSphere.set(new V,1/0);if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cn.setFromBufferAttribute(n),this.morphTargetsRelative?(ln.addVectors(sn.min,cn.min),sn.expandByPoint(ln),ln.addVectors(sn.max,cn.max),sn.expandByPoint(ln)):(sn.expandByPoint(cn.min),sn.expandByPoint(cn.max))}sn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ln));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ln.fromBufferAttribute(a,t),o&&(on.fromBufferAttribute(e,t),ln.add(on)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);let n=t.position,r=t.normal,i=t.uv;!1===this.hasAttribute(`tangent`)&&this.setAttribute(`tangent`,new $t(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new I,f=new I,p=new I,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start;for(let t=r,i=r+n.count;t<i;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start;for(let t=r,i=r+n.count;t<i;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new $t(new Float32Array(3*t.count),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new $t(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}};const dn=new U,fn=new et,pn=new Ke,mn=new V,hn=new V,gn=new V,_n=new V,vn=new V,yn=new V,bn=new V,xn=new V;var Sn=class extends Dt{constructor(e=new un,t=new Yt){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){yn.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(vn.fromBufferAttribute(s,e),a?yn.addScaledVector(vn,r):yn.addScaledVector(vn.sub(t),r))}t.add(yn)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),pn.copy(n.boundingSphere),pn.applyMatrix4(i),fn.copy(e.ray).recast(e.near),!1===pn.containsPoint(fn.origin)&&(fn.intersectSphere(pn,mn)===null||fn.origin.distanceToSquared(mn)>(e.far-e.near)**2))return;dn.copy(i).invert(),fn.copy(e.ray).applyMatrix4(dn),n.boundingBox!==null&&!1===fn.intersectsBox(n.boundingBox)||this._computeIntersections(e,t,fn)}}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex];for(let i=Math.max(s.start,f.start),a=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));i<a;i+=3)r=Cn(this,p,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);i<s;i+=3)r=Cn(this,a,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)),r&&(r.faceIndex=Math.floor(i/3),t.push(r))}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex];for(let i=Math.max(o.start,f.start),a=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));i<a;i+=3)r=Cn(this,p,e,n,c,l,u,i,i+1,i+2),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);i<o;i+=3)r=Cn(this,a,e,n,c,l,u,i,i+1,i+2),r&&(r.faceIndex=Math.floor(i/3),t.push(r))}}};function Cn(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,hn),e.getVertexPosition(c,gn),e.getVertexPosition(l,_n);let u=function(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;xn.copy(s),xn.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(xn);return l<n.near||l>n.far?null:{distance:l,point:xn.clone(),object:e}}(e,t,n,r,hn,gn,_n,bn);if(u){let e=new V;Vt.getBarycoord(bn,hn,gn,_n,e),i&&(u.uv=Vt.getInterpolatedAttribute(i,s,c,l,e,new I)),a&&(u.uv1=Vt.getInterpolatedAttribute(a,s,c,l,e,new I)),o&&(u.normal=Vt.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Vt.getNormal(hn,gn,_n,t.normal),u.face=t,u.barycoord=e}return u}var wn=class e extends un{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Tn(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function En(e){let t={};for(let n=0;n<e.length;n++){let r=Tn(e[n]);for(let e in r)t[e]=r[e]}return t}function Dn(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:!0===t.isXRRenderTarget?t.texture.colorSpace:R.workingColorSpace}const On={clone:Tn,merge:En};var kn=class extends Jt{static get type(){return`ShaderMaterial`}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tn(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)!0===this.extensions[e]&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},An=class extends Dt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=E}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const jn=new V,Mn=new I,Nn=new I;var Pn=class extends An{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*j*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*A*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*j*Math.atan(Math.tan(.5*A*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Mn,Nn),t.subVectors(Nn,Mn)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*A*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fn=class extends Dt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new Pn(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new Pn(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new Pn(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new Pn(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new Pn(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else{if(e!==2001)throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1)}for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},In=class extends be{constructor(e,t,n,r,i,a,o,s,c,l){super(e=e===void 0?[]:e,t=t===void 0?301:t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ln=class extends Ce{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new In(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?o:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wn(5,5,5),i=new kn({name:`CubemapFromEquirect`,uniforms:Tn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Sn(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Fn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};const Rn=new V,zn=new V,Bn=new L;var Vn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rn.subVectors(n,t).cross(zn.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rn),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bn.getNormalMatrix(e),r=this.coplanarPoint(Rn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Hn=new Ke,Un=new V;var Wn=class{constructor(e=new Vn,t=new Vn,n=new Vn,r=new Vn,i=new Vn,a=new Vn){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else{if(t!==2001)throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);n[5].setComponents(o,u,m,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Un.x=r.normal.x>0?e.max.x:e.min.x,Un.y=r.normal.y>0?e.max.y:e.min.y,Un.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Un)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gn(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){!0!==t&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Kn(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);s=e.UNSIGNED_BYTE}return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort(((e,t)=>e.start-t.start));let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var qn=class e extends un{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};const K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L}},envmap:{envMap:{value:null},envMapRotation:{value:new L},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0},uvTransform:{value:new L}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}}},Jn={basic:{uniforms:En([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:En([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:En([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:En([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:En([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:En([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:En([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:En([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:En([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:En([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:En([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new L},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distanceRGBA:{uniforms:En([q.common,q.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distanceRGBA_vert,fragmentShader:K.distanceRGBA_frag},shadow:{uniforms:En([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Jn.physical={uniforms:En([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};const Yn={r:0,b:0,g:0},Xn=new ut,Zn=new U;function Qn(e,t,n,r,i,a,o){let s=new W(0),c,l,u=!0===a?0:1,d=null,f=0,p=null;function m(e){let r=!0===e.isScene?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(Yn,Dn(e)),r.buffers.color.setClear(Yn.r,Yn.g,Yn.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),u=t,h(s,u)},getClearAlpha:function(){return u},setClearAlpha:function(e){u=e,h(s,u)},render:function(t){let n=!1,i=m(t);i===null?h(s,u):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(l===void 0&&(l=new Sn(new wn(1,1,1),new kn({name:`BackgroundCubeMaterial`,uniforms:Tn(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Xn.copy(n.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,r.isCubeTexture&&!1===r.isRenderTargetTexture&&(Xn.y*=-1,Xn.z*=-1),l.material.uniforms.envMap.value=r,l.material.uniforms.flipEnvMap.value=r.isCubeTexture&&!1===r.isRenderTargetTexture?-1:1,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zn.makeRotationFromEuler(Xn)),l.material.toneMapped=R.getTransfer(r.colorSpace)!==C,d===r&&f===r.version&&p===e.toneMapping||(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):r&&r.isTexture&&(c===void 0&&(c=new Sn(new qn(2,2),new kn({name:`BackgroundMaterial`,uniforms:Tn(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=r,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=R.getTransfer(r.colorSpace)!==`srgb`,!0===r.matrixAutoUpdate&&r.updateMatrix(),c.material.uniforms.uvTransform.value.copy(r.matrix),d===r&&f===r.version&&p===e.toneMapping||(c.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}}}function $n(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){!0===s?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i){let a=!0===i.wireframe,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=l(e.createVertexArray()),s[a]=c),c}(h,c,i);a!==v&&(a=v,s(a.object)),_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g),_&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function er(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function tr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=!0===n.logarithmicDepthBuffer,l=!0===n.reverseDepthBuffer&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(!0===t.has(`EXT_texture_filter_anisotropic`)){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function nr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vn,s=new L,c={value:null,needsUpdate:!1};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,!0!==i||l===null){let t=r+4*a,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):function(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}();else{let e=a?0:r,t=4*e,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}}}function rr(e){let t=/* @__PURE__ */ new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Ln(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}var ir=class extends An{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};const ar=[.125,.215,.35,.446,.526,.582],or=new ir,sr=new W;let cr=null,lr=0,ur=0,dr=!1;const fr=(1+Math.sqrt(5))/2,pr=1/fr,mr=[new V(-fr,pr,0),new V(fr,pr,0),new V(-pr,0,fr),new V(pr,0,fr),new V(0,fr,-pr),new V(0,fr,pr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];var hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){cr=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cr,lr,ur),this._renderer.xr.enabled=dr,e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cr=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),dr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:d,format:f,colorSpace:x,depthBuffer:!1},r=gr(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gr(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-4+1+ar.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-4?s=ar[o-e+4-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=/* @__PURE__ */ new Float32Array(108),p=/* @__PURE__ */ new Float32Array(72),m=/* @__PURE__ */ new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new un;h.setAttribute(`position`,new $t(f,3)),h.setAttribute(`uv`,new $t(p,2)),h.setAttribute(`faceIndex`,new $t(m,1)),t.push(h),i>4&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}(r)),this._blurMaterial=function(e,t,n){let r=/* @__PURE__ */ new Float32Array(20),i=new V(0,1,0);return new kn({name:`SphericalGaussianBlur`,defines:{n:20,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:br(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new Sn(this._lodPlanes[0],e);this._renderer.compile(t,or)}_sceneToCubeUV(e,t,n,r){let i=new Pn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(sr),s.toneMapping=0,s.autoClear=!1;let u=new Yt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new Sn(new wn,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(sr),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;_r(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yr()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===e.isRenderTargetTexture?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vr());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Sn(this._lodPlanes[0],i);i.uniforms.envMap.value=e;let o=this._cubeSize;_r(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,or)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=mr[(r-t-1)%mr.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Sn(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):20;m>20&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let h=[],g=0;for(let e=0;e<20;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];_r(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,or)}};function gr(e,t,n){let r=new Ce(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function _r(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function vr(){return new kn({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:br(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yr(){return new kn({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:br(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function br(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xr(e){let t=/* @__PURE__ */ new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){let a=t.get(i),c=a===void 0?0:a.texture.pmremVersion;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return n===null&&(n=new hr(e)),a=o?n.fromEquirectangular(i,a):n.fromCubemap(i,a),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),a.texture;if(a!==void 0)return a.texture;{let c=i.image;return o&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(n===null&&(n=new hr(e)),a=o?n.fromEquirectangular(i):n.fromCubemap(i),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),i.addEventListener(`dispose`,r),a.texture):null}}}return i},dispose:function(){t=/* @__PURE__ */ new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Sr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ce(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Cr(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),!0===s.isInstancedBufferGeometry&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{if(i===void 0)return;{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}}let s=new(ie(n)?tn:en)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return!0===i[t.id]||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function wr(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Tr(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,r,i){switch(t.calls++,r){case e.TRIANGLES:t.triangles+=n/3*i;break;case e.LINES:t.lines+=n/2*i;break;case e.LINE_STRIP:t.lines+=i*(n-1);break;case e.LINE_LOOP:t.lines+=i*n;break;case e.POINTS:t.points+=i*n;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function Er(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new xe;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;!0===e&&(p=1),!0===n&&(p=2),!0===a&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new we(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=4*p;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;!0===e&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),!0===n&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),!0===a&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new I(m,h)},r.set(o,f),o.addEventListener(`dispose`,y)}if(!0===a.isInstancedMesh&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function Dr(e,t,n,r){let i=/* @__PURE__ */ new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(!1===o.hasEventListener(`dispose`,a)&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=/* @__PURE__ */ new WeakMap}}}var Or=class extends be{constructor(e,t,n,r,i,o,s,c,l,u=1026){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&u===1026&&(n=1014),n===void 0&&u===1027&&(n=1020),super(null,r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s===void 0?a:s,this.minFilter=c===void 0?a:c,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};const kr=new be,Ar=new Or(1,1),jr=new we,Mr=new Te,Nr=new In,Pr=[],Fr=[],Ir=/* @__PURE__ */ new Float32Array(16),Lr=/* @__PURE__ */ new Float32Array(9),Rr=/* @__PURE__ */ new Float32Array(4);function zr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Pr[i];if(a===void 0&&(a=new Float32Array(i),Pr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Br(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Vr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Hr(e,t){let n=Fr[t];n===void 0&&(n=new Int32Array(t),Fr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ur(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Wr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Br(n,t))return;e.uniform2fv(this.addr,t),Vr(n,t)}}function Gr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Br(n,t))return;e.uniform3fv(this.addr,t),Vr(n,t)}}function Kr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Br(n,t))return;e.uniform4fv(this.addr,t),Vr(n,t)}}function qr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Br(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Vr(n,t)}else{if(Br(n,r))return;Rr.set(r),e.uniformMatrix2fv(this.addr,!1,Rr),Vr(n,r)}}function Jr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Br(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Vr(n,t)}else{if(Br(n,r))return;Lr.set(r),e.uniformMatrix3fv(this.addr,!1,Lr),Vr(n,r)}}function Yr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Br(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Vr(n,t)}else{if(Br(n,r))return;Ir.set(r),e.uniformMatrix4fv(this.addr,!1,Ir),Vr(n,r)}}function Xr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Zr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Br(n,t))return;e.uniform2iv(this.addr,t),Vr(n,t)}}function Qr(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Br(n,t))return;e.uniform3iv(this.addr,t),Vr(n,t)}}function $r(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Br(n,t))return;e.uniform4iv(this.addr,t),Vr(n,t)}}function ei(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ti(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Br(n,t))return;e.uniform2uiv(this.addr,t),Vr(n,t)}}function ni(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Br(n,t))return;e.uniform3uiv(this.addr,t),Vr(n,t)}}function ri(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Br(n,t))return;e.uniform4uiv(this.addr,t),Vr(n,t)}}function ii(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(Ar.compareFunction=515,a=Ar):a=kr,n.setTexture2D(t||a,i)}function ai(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Mr,i)}function oi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Nr,i)}function si(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||jr,i)}function ci(e,t){e.uniform1fv(this.addr,t)}function li(e,t){let n=zr(t,this.size,2);e.uniform2fv(this.addr,n)}function ui(e,t){let n=zr(t,this.size,3);e.uniform3fv(this.addr,n)}function di(e,t){let n=zr(t,this.size,4);e.uniform4fv(this.addr,n)}function fi(e,t){let n=zr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function pi(e,t){let n=zr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mi(e,t){let n=zr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hi(e,t){e.uniform1iv(this.addr,t)}function gi(e,t){e.uniform2iv(this.addr,t)}function _i(e,t){e.uniform3iv(this.addr,t)}function vi(e,t){e.uniform4iv(this.addr,t)}function yi(e,t){e.uniform1uiv(this.addr,t)}function bi(e,t){e.uniform2uiv(this.addr,t)}function xi(e,t){e.uniform3uiv(this.addr,t)}function Si(e,t){e.uniform4uiv(this.addr,t)}function Ci(e,t,n){let r=this.cache,i=t.length,a=Hr(n,i);Br(r,a)||(e.uniform1iv(this.addr,a),Vr(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||kr,a[e])}function wi(e,t,n){let r=this.cache,i=t.length,a=Hr(n,i);Br(r,a)||(e.uniform1iv(this.addr,a),Vr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Mr,a[e])}function Ti(e,t,n){let r=this.cache,i=t.length,a=Hr(n,i);Br(r,a)||(e.uniform1iv(this.addr,a),Vr(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Nr,a[e])}function Ei(e,t,n){let r=this.cache,i=t.length,a=Hr(n,i);Br(r,a)||(e.uniform1iv(this.addr,a),Vr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||jr,a[e])}var Di=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Ur;case 35664:return Wr;case 35665:return Gr;case 35666:return Kr;case 35674:return qr;case 35675:return Jr;case 35676:return Yr;case 5124:case 35670:return Xr;case 35667:case 35671:return Zr;case 35668:case 35672:return Qr;case 35669:case 35673:return $r;case 5125:return ei;case 36294:return ti;case 36295:return ni;case 36296:return ri;case 35678:case 36198:case 36298:case 36306:case 35682:return ii;case 35679:case 36299:case 36307:return ai;case 35680:case 36300:case 36308:case 36293:return oi;case 36289:case 36303:case 36311:case 36292:return si}}(t.type)}},Oi=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ci;case 35664:return li;case 35665:return ui;case 35666:return di;case 35674:return fi;case 35675:return pi;case 35676:return mi;case 5124:case 35670:return hi;case 35667:case 35671:return gi;case 35668:case 35672:return _i;case 35669:case 35673:return vi;case 5125:return yi;case 36294:return bi;case 36295:return xi;case 36296:return Si;case 35678:case 36198:case 36298:case 36306:case 35682:return Ci;case 35679:case 36299:case 36307:return wi;case 35680:case 36300:case 36308:case 36293:return Ti;case 36289:case 36303:case 36311:case 36292:return Ei}}(t.type)}},ki=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};const Ai=/(\w+)(\])?(\[|\.)?/g;function ji(e,t){e.seq.push(t),e.map[t.id]=t}function Mi(e,t,n){let r=e.name,i=r.length;for(Ai.lastIndex=0;;){let a=Ai.exec(r),o=Ai.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ji(n,l===void 0?new Di(s,e,t):new Oi(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ki(s),ji(n,e)),n=e}}}var Ni=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Mi(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];!1!==o.needsUpdate&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Pi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let Fi=0;const Ii=new L;function Li(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}function Ri(e,t){let n=function(e){R._getMatrix(Ii,R.workingColorSpace,e);let t=`mat3( ${Ii.elements.map((e=>e.toFixed(4)))} )`;switch(R.getTransfer(e)){case S:return[t,`LinearTransferOETF`];case C:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`\treturn ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function zi(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}const Bi=new V;function Vi(){return R.getLuminanceCoefficients(Bi),[`float luminance( const in vec3 rgb ) {`,`\tconst vec3 weights = vec3( ${Bi.x.toFixed(4)}, ${Bi.y.toFixed(4)}, ${Bi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Hi(e){return e!==``}function Ui(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ki(e){return e.replace(Gi,Ji)}const qi=/* @__PURE__ */ new Map;function Ji(e,t){let n=K[t];if(n===void 0){let e=qi.get(t);if(e===void 0)throw Error(`Can not resolve #include <`+t+`>`);n=K[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e)}return Ki(n)}const Yi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xi(e){return e.replace(Yi,Zi)}function Zi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Qi(e){let t=`precision ${e.precision} float;\n\tprecision ${e.precision} int;\n\tprecision ${e.precision} sampler2D;\n\tprecision ${e.precision} samplerCube;\n\tprecision ${e.precision} sampler3D;\n\tprecision ${e.precision} sampler2DArray;\n\tprecision ${e.precision} sampler2DShadow;\n\tprecision ${e.precision} samplerCubeShadow;\n\tprecision ${e.precision} sampler2DArrayShadow;\n\tprecision ${e.precision} isampler2D;\n\tprecision ${e.precision} isampler3D;\n\tprecision ${e.precision} isamplerCube;\n\tprecision ${e.precision} isampler2DArray;\n\tprecision ${e.precision} usampler2D;\n\tprecision ${e.precision} usampler3D;\n\tprecision ${e.precision} usamplerCube;\n\tprecision ${e.precision} usampler2DArray;\n\t`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function $i(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}(n),l=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),u=function(e){let t=`ENVMAP_MODE_REFLECTION`;return e.envMap&&e.envMapMode===302&&(t=`ENVMAP_MODE_REFRACTION`),t}(n),d=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Hi).join(`
`)}(n),m=function(e){let t=[];for(let n in e){let r=e[n];!1!==r&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Hi).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Hi).join(`
`),_.length>0&&(_+=`
`)):(g=[Qi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&!1===n.flatShading?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Hi).join(`
`),_=[Qi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:zi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Ri(`linearToOutputTexel`,n.outputColorSpace),Vi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Hi).join(`
`)),o=Ki(o),o=Ui(o,n),o=Wi(o,n),s=Ki(s),s=Ui(s,n),s=Wi(s,n),o=Xi(o),s=Xi(s),!0!==n.isRawShaderMaterial&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Pi(i,i.VERTEX_SHADER,y),S=Pi(i,i.FRAGMENT_SHADER,b);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h).trim(),r=i.getShaderInfoLog(x).trim(),a=i.getShaderInfoLog(S).trim(),o=!0,s=!0;if(!1===i.getProgramParameter(h,i.LINK_STATUS)){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Li(i,x,`vertex`),r=Li(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?r!==``&&a!==``||(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:g},fragmentShader:{log:a,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ni(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w,T;i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?!0===n.morphTargets&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h),this.getUniforms=function(){return w===void 0&&C(this),w},this.getAttributes=function(){return T===void 0&&C(this),T};let E=!1===n.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===E&&(E=i.getProgramParameter(h,37297)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fi++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}let ea=0;var ta=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return!1===a.has(r)&&(a.add(r),r.usedTimes++),!1===a.has(i)&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new na(e),t.set(e,n)),n}},na=class{constructor(e){this.id=ea++,this.code=e,this.usedTimes=0}};function ra(e,t,n,r,i,a,o){let s=new dt,c=new ta,l=/* @__PURE__ */ new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,S=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),C=S&&S.mapping===306?S.image.height:null,w=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D,O,k,A,j=0;if(y.morphAttributes.position!==void 0&&(j=1),y.morphAttributes.normal!==void 0&&(j=2),y.morphAttributes.color!==void 0&&(j=3),w){let e=Jn[w];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),ee=!0===_.isInstancedMesh,te=!0===_.isBatchedMesh,P=!!a.map,F=!!a.matcap,ne=!!S,I=!!a.aoMap,L=!!a.lightMap,re=!!a.bumpMap,ie=!!a.normalMap,ae=!!a.displacementMap,oe=!!a.emissiveMap,se=!!a.metalnessMap,ce=!!a.roughnessMap,le=a.anisotropy>0,ue=a.clearcoat>0,de=a.dispersion>0,fe=a.iridescence>0,pe=a.sheen>0,me=a.transmission>0,he=le&&!!a.anisotropyMap,ge=ue&&!!a.clearcoatMap,z=ue&&!!a.clearcoatNormalMap,_e=ue&&!!a.clearcoatRoughnessMap,B=fe&&!!a.iridescenceMap,ve=fe&&!!a.iridescenceThicknessMap,ye=pe&&!!a.sheenColorMap,be=pe&&!!a.sheenRoughnessMap,xe=!!a.specularMap,Se=!!a.specularColorMap,Ce=!!a.specularIntensityMap,we=me&&!!a.transmissionMap,Te=me&&!!a.thicknessMap,Ee=!!a.gradientMap,V=!!a.alphaMap,De=a.alphaTest>0,Oe=!!a.alphaHash,ke=!!a.extensions,Ae=0;a.toneMapped&&(M!==null&&!0!==M.isXRRenderTarget||(Ae=e.toneMapping));let je={shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:!0===a.isRawShaderMaterial,glslVersion:a.glslVersion,precision:p,batching:te,batchingColor:te&&_._colorsTexture!==null,instancing:ee,instancingColor:ee&&_.instanceColor!==null,instancingMorph:ee&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:M===null?e.outputColorSpace:!0===M.isXRRenderTarget?M.texture.colorSpace:x,alphaToCoverage:!!a.alphaToCoverage,map:P,matcap:F,envMap:ne,envMapMode:ne&&S.mapping,envMapCubeUVHeight:C,aoMap:I,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:f&&ae,emissiveMap:oe,normalMapObjectSpace:ie&&a.normalMapType===1,normalMapTangentSpace:ie&&a.normalMapType===0,metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:he,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:z,clearcoatRoughnessMap:_e,dispersion:de,iridescence:fe,iridescenceMap:B,iridescenceThicknessMap:ve,sheen:pe,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:me,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:!1===a.transparent&&a.blending===1&&!1===a.alphaToCoverage,alphaMap:V,alphaTest:De,alphaHash:Oe,combine:a.combine,mapUv:P&&h(a.map.channel),aoMapUv:I&&h(a.aoMap.channel),lightMapUv:L&&h(a.lightMap.channel),bumpMapUv:re&&h(a.bumpMap.channel),normalMapUv:ie&&h(a.normalMap.channel),displacementMapUv:ae&&h(a.displacementMap.channel),emissiveMapUv:oe&&h(a.emissiveMap.channel),metalnessMapUv:se&&h(a.metalnessMap.channel),roughnessMapUv:ce&&h(a.roughnessMap.channel),anisotropyMapUv:he&&h(a.anisotropyMap.channel),clearcoatMapUv:ge&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:z&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:be&&h(a.sheenRoughnessMap.channel),specularMapUv:xe&&h(a.specularMap.channel),specularColorMapUv:Se&&h(a.specularColorMap.channel),specularIntensityMapUv:Ce&&h(a.specularIntensityMap.channel),transmissionMapUv:we&&h(a.transmissionMap.channel),thicknessMapUv:Te&&h(a.thicknessMap.channel),alphaMapUv:V&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ie||le),vertexColors:a.vertexColors,vertexAlphas:!0===a.vertexColors&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:!0===_.isPoints&&!!y.attributes.uv&&(P||V),fog:!!v,useFog:!0===a.fog,fogExp2:!!v&&v.isFogExp2,flatShading:!0===a.flatShading,sizeAttenuation:!0===a.sizeAttenuation,logarithmicDepthBuffer:d,reverseDepthBuffer:N,skinning:!0===_.isSkinnedMesh,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:j,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:P&&!0===a.map.isVideoTexture&&R.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&!0===a.emissiveMap.isVideoTexture&&R.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ke&&!0===a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&!0===a.extensions.multiDraw||te)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return!1===t.isRawShaderMaterial&&(function(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}(n,t),function(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=Jn[t];n=On.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new $i(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes==0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function ia(){let e=/* @__PURE__ */ new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function aa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sa(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):!0===o.transparent?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):!0===o.transparent?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||aa),r.length>1&&r.sort(t||oa),i.length>1&&i.sort(t||oa)}}}function ca(){let e=/* @__PURE__ */ new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sa,e.set(t,[i])):n>=r.length?(i=new sa,r.push(i)):i=r[n],i},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function la(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}let ua=0;function da(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fa(e){let t=new la,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(da);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(.5*y.width,0,0),e.halfHeight.set(0,.5*y.height,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(!0===e.has(`OES_texture_float_linear`)?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;y.directionalLength===c&&y.pointLength===l&&y.spotLength===u&&y.rectAreaLength===d&&y.hemiLength===f&&y.numDirectionalShadows===p&&y.numPointShadows===m&&y.numSpotShadows===h&&y.numSpotMaps===g&&y.numLightProbes===v||(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=ua++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(.5*f.width,0,0),e.halfHeight.set(0,.5*f.height,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function pa(e){let t=new fa(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function ma(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pa(e),t.set(n,[a])):r>=i.length?(a=new pa(e),i.push(a)):a=i[r],a},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}var ha=class extends Jt{static get type(){return`MeshDepthMaterial`}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ga=class extends Jt{static get type(){return`MeshDistanceMaterial`}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _a(e,t,n){let r=new Wn,i=new I,o=new I,s=new xe,c=new ha({depthPacking:3201}),l=new ga,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new un;h.setAttribute(`position`,new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Sn(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ce(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=!0===r.isPointLight?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=!0===r.isPointLight?l:c,e.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}return a.visible=n.visible,a.wireframe=n.wireframe,a.side=i===3?n.shadowSide===null?n.side:n.shadowSide:n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===r.isPointLight&&!0===a.isMeshDistanceMaterial&&(e.properties.get(a).light=r),a}function x(n,i,a,o,s){if(!1===n.visible)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}this.render=function(t,n,c){if(!1===_.enabled||!1===_.autoUpdate&&!1===_.needsUpdate||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(!1===f.autoUpdate&&!1===f.needsUpdate)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),o.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(o.x=Math.floor(d/g.x),i.x=o.x*g.x,f.mapSize.x=o.x),i.y>d&&(o.y=Math.floor(d/g.y),i.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||!0===m||!0===h){let e=this.type===3?{}:{minFilter:a,magFilter:a};f.map!==null&&f.map.dispose(),f.map=new Ce(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}!0!==f.isPointLightShadow&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)}}const va={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function ya(e,t){let n=new function(){let t=!1,n=new xe,r=null,i=new xe(0,0,0,0);return{setMask:function(n){r===n||t||(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){!0===s&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),!1===i.equals(n)&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i===t||n||(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=va[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n===r||t||(e.stencilMask(r),n=r)},setFunc:function(t,n,o){r===t&&i===n&&a===o||(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){o===t&&s===n&&c===r||(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=/* @__PURE__ */ new WeakMap,o=/* @__PURE__ */ new WeakMap,s={},c={},l=/* @__PURE__ */ new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new W(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),P=new xe().fromArray(ee),F=new xe().fromArray(te);function ne(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};function L(t){!0!==s[t]&&(e.enable(t),s[t]=!0)}function re(t){!1!==s[t]&&(e.disable(t),s[t]=!1)}I[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),L(e.CULL_FACE),oe(0);let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t!==0){if(!1===f&&(L(e.BLEND),f=!0),t===5)a||=n,o||=r,s||=i,n===m&&a===_||(e.blendEquationSeparate(ie[n],ie[a]),m=n,_=a),r===h&&i===g&&o===v&&s===y||(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),h=r,g=i,v=o,y=s),!1!==c.equals(b)&&l===x||(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1;else if(t!==p||u!==S){if(m===100&&_===100||(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else!0===f&&(re(e.BLEND),f=!1)}function se(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function ce(t){t===0?re(e.CULL_FACE):(L(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function R(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),E===n&&D===r||(e.polygonOffset(n,r),E=n,D=r)):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:re,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){r=l.get(n),r===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&!1===t.transparent?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),!0===t.alphaToCoverage?L(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:R,setScissorTest:function(t){t?L(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+O-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),i.type===t&&i.texture===n||(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){!1===P.equals(t)&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){!1===F.equals(t)&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},M=null,N={},c={},l=/* @__PURE__ */ new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new W(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ba(e,t,n,r){let i=function(e){switch(e){case c:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case d:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case 1021:case 1024:return e*t;case 1025:return e*t*2;case 1028:case 1029:return e*t/i.components*i.byteLength;case p:case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case f:case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xa(e,t,c,l,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator<`u`&&/OculusBrowser/g.test(navigator.userAgent),h=new I,g=/* @__PURE__ */ new WeakMap,_,v=/* @__PURE__ */ new WeakMap,y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):ae(`canvas`)}function x(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=b(n,a));let o=t?b(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?S:R.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return s!==e.R16F&&s!==e.R32F&&s!==e.RG16F&&s!==e.RG32F&&s!==e.RGBA16F&&s!==e.RGBA32F||t.get(`EXT_color_buffer_float`),s}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return!0===C(e)||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),function(e){let t=l.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=v.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&j(e),Object.keys(r).length===0&&v.delete(n)}l.remove(e)}(t),t.isVideoTexture&&g.delete(t)}function A(t){let n=t.target;n.removeEventListener(`dispose`,A),function(t){let n=l.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),l.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=l.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),l.remove(r[t])}l.remove(t)}(n)}function j(t){let n=l.get(t);e.deleteTexture(n.__webglTexture);let r=t.source;delete v.get(r)[n.__cacheKey],f.memory.textures--}let M=0;function N(t,n){let r=l.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),!1===t.isRenderTargetTexture&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else{if(!1!==e.complete)return void L(r,t,n);console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`)}}c.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}let ee={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},te={[a]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[s]:e.LINEAR_MIPMAP_LINEAR},P={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,r){if(r.type!==1015||!1!==t.has(`OES_texture_float_linear`)||r.magFilter!==1006&&r.magFilter!==1007&&r.magFilter!==1005&&r.magFilter!==1008&&r.minFilter!==1006&&r.minFilter!==1007&&r.minFilter!==1005&&r.minFilter!==1008||console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[r.wrapT]),n!==e.TEXTURE_3D&&n!==e.TEXTURE_2D_ARRAY||e.texParameteri(n,e.TEXTURE_WRAP_R,ee[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,P[r.compareFunction])),!0===t.has(`EXT_texture_filter_anisotropic`)){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&!1===t.has(`OES_texture_float_linear`))return;if(r.anisotropy>1||l.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,u.getMaxAnisotropy())),l.get(r).__currentAnisotropy=r.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function L(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ne(t,n),o=n.source;c.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=l.get(o);if(o.version!==s.__version||!0===a){c.activeTexture(e.TEXTURE0+r);let t=R.getPrimaries(R.workingColorSpace),l=n.colorSpace===``?null:R.getPrimaries(n.colorSpace),f=n.colorSpace===``||t===l?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=x(n.image,!1,u.maxTextureSize);p=de(n,p);let m=d.convert(n.format,n.colorSpace),h=d.convert(n.type),g,_=E(n.internalFormat,m,h,n.colorSpace,n.isVideoTexture);F(i,n);let v=n.mipmaps,y=!0!==n.isVideoTexture,b=s.__version===void 0||!0===a,S=o.dataReady,T=O(n,p);if(n.isDepthTexture)_=D(n.format===1027,n.type),b&&(y?c.texStorage2D(e.TEXTURE_2D,1,_,p.width,p.height):c.texImage2D(e.TEXTURE_2D,0,_,p.width,p.height,0,m,h,null));else if(n.isDataTexture){if(v.length>0){y&&b&&c.texStorage2D(e.TEXTURE_2D,T,_,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)g=v[t],y?S&&c.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,m,h,g.data):c.texImage2D(e.TEXTURE_2D,t,_,g.width,g.height,0,m,h,g.data);n.generateMipmaps=!1}else y?(b&&c.texStorage2D(e.TEXTURE_2D,T,_,p.width,p.height),S&&c.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,m,h,p.data)):c.texImage2D(e.TEXTURE_2D,0,_,p.width,p.height,0,m,h,p.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){y&&b&&c.texStorage3D(e.TEXTURE_2D_ARRAY,T,_,v[0].width,v[0].height,p.depth);for(let t=0,r=v.length;t<r;t++)if(g=v[t],n.format!==1023){if(m!==null){if(y){if(S){if(n.layerUpdates.size>0){let r=ba(g.width,g.height,n.format,n.type);for(let i of n.layerUpdates){let n=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);c.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,m,n)}n.clearLayerUpdates()}else c.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,p.depth,m,g.data)}}else c.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,_,g.width,g.height,p.depth,0,g.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?S&&c.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,p.depth,m,h,g.data):c.texImage3D(e.TEXTURE_2D_ARRAY,t,_,g.width,g.height,p.depth,0,m,h,g.data)}else{y&&b&&c.texStorage2D(e.TEXTURE_2D,T,_,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)g=v[t],n.format===1023?y?S&&c.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,m,h,g.data):c.texImage2D(e.TEXTURE_2D,t,_,g.width,g.height,0,m,h,g.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?S&&c.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,m,g.data):c.compressedTexImage2D(e.TEXTURE_2D,t,_,g.width,g.height,0,g.data)}}else if(n.isDataArrayTexture){if(y){if(b&&c.texStorage3D(e.TEXTURE_2D_ARRAY,T,_,p.width,p.height,p.depth),S){if(n.layerUpdates.size>0){let t=ba(p.width,p.height,n.format,n.type);for(let r of n.layerUpdates){let n=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);c.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,h,n)}n.clearLayerUpdates()}else c.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}}else c.texImage3D(e.TEXTURE_2D_ARRAY,0,_,p.width,p.height,p.depth,0,m,h,p.data)}else if(n.isData3DTexture)y?(b&&c.texStorage3D(e.TEXTURE_3D,T,_,p.width,p.height,p.depth),S&&c.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):c.texImage3D(e.TEXTURE_3D,0,_,p.width,p.height,p.depth,0,m,h,p.data);else if(n.isFramebufferTexture){if(b){if(y)c.texStorage2D(e.TEXTURE_2D,T,_,p.width,p.height);else{let t=p.width,n=p.height;for(let r=0;r<T;r++)c.texImage2D(e.TEXTURE_2D,r,_,t,n,0,m,h,null),t>>=1,n>>=1}}}else if(v.length>0){if(y&&b){let t=fe(v[0]);c.texStorage2D(e.TEXTURE_2D,T,_,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)g=v[t],y?S&&c.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,g):c.texImage2D(e.TEXTURE_2D,t,_,m,h,g);n.generateMipmaps=!1}else if(y){if(b){let t=fe(p);c.texStorage2D(e.TEXTURE_2D,T,_,t.width,t.height)}S&&c.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,p)}else c.texImage2D(e.TEXTURE_2D,0,_,m,h,p);C(n)&&w(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function re(t,n,r,i,a,o){let s=d.convert(r.format,r.colorSpace),u=d.convert(r.type),f=E(r.internalFormat,s,u,r.colorSpace),m=l.get(n),h=l.get(r);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?c.texImage3D(a,o,f,t,r,n.depth,0,s,u,null):c.texImage2D(a,o,f,t,r,0,s,u,null)}c.bindFramebuffer(e.FRAMEBUFFER,t),ue(n)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,h.__webglTexture,0,le(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,h.__webglTexture,o),c.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=le(n);ue(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=E(a.internalFormat,o,s,a.colorSpace),l=le(n);r&&!1===ue(n)?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):ue(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t){let n=l.get(t),r=!0===t.isWebGLCubeRenderTarget;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);(function(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(c.bindFramebuffer(e.FRAMEBUFFER,t),!n.depthTexture||!n.depthTexture.isDepthTexture)throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=l.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),N(n.depthTexture,0);let i=r.__webglTexture,a=le(n);if(n.depthTexture.format===1026)ue(n)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else{if(n.depthTexture.format!==1027)throw Error(`Unknown depthTexture format`);ue(n)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0)}})(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(c.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ie(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(c.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ie(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}c.bindFramebuffer(e.FRAMEBUFFER,null)}let se=[],ce=[];function le(e){return Math.min(u.maxSamples,e.samples)}function ue(e){let n=l.get(e);return e.samples>0&&!0===t.has(`WEBGL_multisampled_render_to_texture`)&&!1!==n.__useRenderToTexture}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return!0===e.isCompressedTexture||!0===e.isVideoTexture||n!==`srgb-linear`&&n!==``&&(R.getTransfer(n)===`srgb`?r===1023&&i===1009||console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=M;return e>=u.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+u.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.setTexture2D=N,this.setTexture2DArray=function(t,n){let r=l.get(t);t.version>0&&r.__version!==t.version?L(r,t,n):c.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)},this.setTexture3D=function(t,n){let r=l.get(t);t.version>0&&r.__version!==t.version?L(r,t,n):c.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=function(t,n){let r=l.get(t);t.version>0&&r.__version!==t.version?function(t,n,r){if(n.image.length!==6)return;let i=ne(t,n),a=n.source;c.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=l.get(a);if(a.version!==o.__version||!0===i){c.activeTexture(e.TEXTURE0+r);let t=R.getPrimaries(R.workingColorSpace),s=n.colorSpace===``?null:R.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)m[e]=f||p?p?n.image[e].image:n.image[e]:x(n.image[e],!0,u.maxCubemapSize),m[e]=de(n,m[e]);let h=m[0],g=d.convert(n.format,n.colorSpace),_=d.convert(n.type),v=E(n.internalFormat,g,_,n.colorSpace),y=!0!==n.isVideoTexture,b=o.__version===void 0||!0===i,S=a.dataReady,T,D=O(n,h);if(F(e.TEXTURE_CUBE_MAP,n),f){y&&b&&c.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,h.width,h.height);for(let t=0;t<6;t++){T=m[t].mipmaps;for(let r=0;r<T.length;r++){let i=T[r];n.format===1023?y?S&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?S&&c.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):c.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(T=n.mipmaps,y&&b){T.length>0&&D++;let t=fe(m[0]);c.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?S&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<T.length;n++){let r=T[n].image[t].image;y?S&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?S&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let n=0;n<T.length;n++){let r=T[n];y?S&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}C(n)&&w(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}(r,t,n):c.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)},this.rebindTextures=function(t,n,r){let i=l.get(t);n!==void 0&&re(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&oe(t)},this.setupRenderTarget=function(t){let n=t.texture,r=l.get(t),i=l.get(n);t.addEventListener(`dispose`,A);let a=t.textures,o=!0===t.isWebGLCubeRenderTarget,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,f.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=l.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&!1===ue(t)){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],c.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=d.convert(i.format,i.colorSpace),s=d.convert(i.type),c=E(i.internalFormat,o,s,i.colorSpace,!0===t.isXRRenderTarget),l=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(r.__webglDepthRenderbuffer,t,!0)),c.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){c.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),F(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)re(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else re(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);C(n)&&w(e.TEXTURE_CUBE_MAP),c.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=l.get(i);c.bindTexture(e.TEXTURE_2D,o.__webglTexture),F(e.TEXTURE_2D,i),re(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,0),C(i)&&w(e.TEXTURE_2D)}c.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),c.bindTexture(a,i.__webglTexture),F(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)re(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else re(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);C(n)&&w(a),c.unbindTexture()}t.depthBuffer&&oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(C(r)){let t=T(e),n=l.get(r).__webglTexture;c.bindTexture(t,n),w(t),c.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(!1===ue(t)){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=l.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)c.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),c.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);c.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),c.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let c=0;c<n.length;c++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[c]);let t=l.get(n[c]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),!0===m&&(se.length=0,ce.length=0,se.push(e.COLOR_ATTACHMENT0+c),t.depthBuffer&&!1===t.resolveDepthBuffer&&(se.push(o),ce.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(c.bindFramebuffer(e.READ_FRAMEBUFFER,null),c.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){c.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=l.get(n[t]).__webglTexture;c.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}c.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&!1===t.resolveDepthBuffer&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ue}function Sa(e,t){return{convert:function(n,r=``){let i,a=R.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i===null)return null;if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get(`WEBGL_compressed_texture_s3tc`),i===null)return null;if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i===null)return null;if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i===null)return null;if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i===null)return null;if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i===null)return null;if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i===null)return null;if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ca=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wa=class extends Dt{constructor(){super(),this.isGroup=!0,this.type=`Group`}};const Ta={type:`move`};var Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ta)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Da=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new be;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sn(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oa=class extends D{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,l=null,u=null,d=null,p=null,m=null,h=null,g=new Da,_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new I,C=null,w=new Pn;w.viewport=new xe;let T=new Pn;T.viewport=new xe;let E=[w,T],D=new Ca,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,g.reset(),e.setRenderTarget(v),m=null,p=null,d=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++){if(e>=x.length){x.push(n),r=e;break}if(x[e]===null){x[e]=n,r=e;break}}if(r===-1)break}let i=b[r];i&&i.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ea,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ea,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ea,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,!0===n.isPresenting&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,!0===n.isPresenting&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),!0!==_.xrCompatible&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0){let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ce(m.framebufferWidth,m.framebufferHeight,{format:f,type:c,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?1027:1026,a=_.stencil?1020:1014);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=new XRWebGLBinding(r,t),p=d.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Ce(p.textureWidth,p.textureHeight,{format:f,type:c,depthTexture:new Or(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:!1===p.ignoreDepthValues})}y.isXRRenderTarget=!0,this.setFoveation(s),l=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let ee=new V,te=new V;function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,O===D.near&&k===D.far||(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),w.layers.mask=2|e.layers.mask,T.layers.mask=4|e.layers.mask,D.layers.mask=w.layers.mask|T.layers.mask;let i=e.parent,a=D.cameras;P(D,i);for(let e=0;e<a.length;e++)P(a[e],i);a.length===2?function(e,t,n){ee.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=ee.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=2*j*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(p!==null||m!==null)return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)};let F=null,ne=new Gn;ne.setAnimationLoop((function(t,i){if(u=i.getViewerPose(l||a),h=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let n=!1;t.length!==D.cameras.length&&(D.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(m!==null)a=m.getViewport(i);else{let t=d.getViewSubImage(p,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(y,t.colorTexture,p.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(y))}let o=E[r];o===void 0&&(o=new Pn,o.layers.enable(r),o.viewport=new xe,E[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),!0===n&&D.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=d.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&g.init(e,n,r.renderState)}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null})),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}};const ka=new ut,Aa=new U;function ja(e,t){function n(e,t){!0===e.matrixAutoUpdate&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,ka.copy(o),ka.x*=-1,ka.y*=-1,ka.z*=-1,a.isCubeTexture&&!1===a.isRenderTargetTexture&&(ka.y*=-1,ka.z*=-1),e.envMapRotation.value.setFromMatrix4(Aa.makeRotationFromEuler(ka)),e.flipEnvMap.value=a.isCubeTexture&&!1===a.isRenderTargetTexture?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Dn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=.5*i,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Ma(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(!1===e.equals(i))return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;r>0&&(n+=16-r),e.__size=n,e.__cache={}}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(!0===c(i,t,r,a)){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var Na=class{constructor(e={}){let{canvas:t=oe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=/* @__PURE__ */ new Uint32Array(4),m=/* @__PURE__ */ new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=b,this.toneMapping=0,this.toneMappingExposure=1;let y=this,S=!1,C=0,w=0,T=null,E=-1,D=null,O=new xe,k=new xe,A=null,j=new W(0),M=0,N=t.width,ee=t.height,te=1,P=null,F=null,ne=new xe(0,0,N,ee),I=new xe(0,0,N,ee),L=!1,re=new Wn,ie=!1,ae=!1,se=new U,le=new U,ue=new V,de=new xe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return T===null?te:1}let he,ge,z,_e,B,ve,ye,be,Se,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,H=n;function ze(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r170`),t.addEventListener(`webglcontextlost`,He,!1),t.addEventListener(`webglcontextrestored`,Ue,!1),t.addEventListener(`webglcontextcreationerror`,We,!1),H===null){let t=`webgl2`;if(H=ze(t,e),H===null)throw ze(t)?/* @__PURE__ */ Error(`Error creating WebGL context with your selected attributes.`):/* @__PURE__ */ Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}function Be(){he=new Sr(H),he.init(),Ie=new Sa(H,he),ge=new tr(H,he,e,Ie),z=new ya(H,he),ge.reverseDepthBuffer&&d&&z.buffers.depth.setReversed(!0),_e=new Tr(H),B=new ia,ve=new xa(H,he,z,B,ge,Ie,_e),ye=new rr(y),be=new xr(y),Se=new Kn(H),Le=new $n(H,Se),we=new Cr(H,Se,_e,Le),Te=new Dr(H,we,Se,_e),Ne=new Er(H,ge,ve),Ae=new nr(B),Ee=new ra(y,ye,be,he,ge,Le,Ae),De=new ja(y,B),Oe=new ca,ke=new ma(he),Me=new Qn(y,ye,be,z,Te,f,s),je=new _a(y,Te,ge),Re=new Ma(H,_e,ge,z),Pe=new er(H,he,_e),Fe=new wr(H,he,_e),_e.programs=Ee.programs,y.capabilities=ge,y.extensions=he,y.properties=B,y.renderLists=Oe,y.shadowMap=je,y.state=z,y.info=_e}Be();let Ve=new Oa(y,H);function He(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),S=!0}function Ue(){console.log(`THREE.WebGLRenderer: Context Restored.`),S=!1;let e=_e.autoReset,t=je.enabled,n=je.autoUpdate,r=je.needsUpdate,i=je.type;Be(),_e.autoReset=e,je.enabled=t,je.autoUpdate=n,je.needsUpdate=r,je.type=i}function We(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ge(e){let t=e.target;t.removeEventListener(`dispose`,Ge),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach((function(e){Ee.releaseProgram(e)})),e.isShaderMaterial&&Ee.releaseShaderCache(e))})(e),B.remove(e)}(t)}function Ke(e,t,n){!0===e.transparent&&e.side===2&&!1===e.forceSinglePass?(e.side=1,e.needsUpdate=!0,nt(e,t,n),e.side=0,e.needsUpdate=!0,nt(e,t,n),e.side=2):nt(e,t,n)}this.xr=Ve,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(e){e!==void 0&&(te=e,this.setSize(N,ee,!1))},this.getSize=function(e){return e.set(N,ee)},this.setSize=function(e,n,r=!0){Ve.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(N=e,ee=n,t.width=Math.floor(e*te),t.height=Math.floor(n*te),!0===r&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(N*te,ee*te).floor()},this.setDrawingBufferSize=function(e,n,r){N=e,ee=n,te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(ne)},this.setViewport=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),z.viewport(O.copy(ne).multiplyScalar(te).round())},this.getScissor=function(e){return e.copy(I)},this.setScissor=function(e,t,n,r){e.isVector4?I.set(e.x,e.y,e.z,e.w):I.set(e,t,n,r),z.scissor(k.copy(I).multiplyScalar(te).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(e){z.setScissorTest(L=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){F=e},this.getClearColor=function(e){return e.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(T!==null){let t=T.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=T.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Me.getClearColor(),r=Me.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,H.clearBufferuiv(H.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,H.clearBufferiv(H.COLOR,0,m))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),Oe.dispose(),ke.dispose(),B.dispose(),ye.dispose(),be.dispose(),Te.dispose(),Le.dispose(),Re.dispose(),Ee.dispose(),Ve.dispose(),Ve.removeEventListener(`sessionstart`,Je),Ve.removeEventListener(`sessionend`,Ye),Xe.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){!0!==t.isScene&&(t=fe),ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=T===null?y.outputColorSpace:!0===T.isXRRenderTarget?T.texture.colorSpace:x,c=(r.isMeshStandardMaterial?be:ye).get(r.envMap||o),l=!0===r.vertexColors&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(T!==null&&!0!==T.isXRRenderTarget||(m=y.toneMapping));let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=B.get(r),b=g.state.lights;if(!0===ie&&(!0===ae||e!==D)){let t=e===D&&r.id===E;Ae.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||v.outputColorSpace!==s||i.isBatchedMesh&&!1===v.batching?S=!0:i.isBatchedMesh||!0!==v.batching?i.isBatchedMesh&&!0===v.batchingColor&&i.colorTexture===null||i.isBatchedMesh&&!1===v.batchingColor&&i.colorTexture!==null||i.isInstancedMesh&&!1===v.instancing?S=!0:i.isInstancedMesh||!0!==v.instancing?i.isSkinnedMesh&&!1===v.skinning?S=!0:i.isSkinnedMesh||!0!==v.skinning?i.isInstancedMesh&&!0===v.instancingColor&&i.instanceColor===null||i.isInstancedMesh&&!1===v.instancingColor&&i.instanceColor!==null||i.isInstancedMesh&&!0===v.instancingMorph&&i.morphTexture===null||i.isInstancedMesh&&!1===v.instancingMorph&&i.morphTexture!==null||v.envMap!==c||!0===r.fog&&v.fog!==a?S=!0:v.numClippingPlanes===void 0||v.numClippingPlanes===Ae.numPlanes&&v.numIntersection===Ae.numIntersection?(v.vertexAlphas!==l||v.vertexTangents!==u||v.morphTargets!==d||v.morphNormals!==f||v.morphColors!==p||v.toneMapping!==m||v.morphTargetsCount!==_)&&(S=!0):S=!0:S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;!0===S&&(C=nt(r,t,i));let w=!1,O=!1,k=!1,A=C.getUniforms(),j=v.uniforms;if(z.useProgram(C.program)&&(w=!0,O=!0,k=!0),r.id!==E&&(E=r.id,O=!0),w||D!==e){z.buffers.depth.getReversed()?(se.copy(e.projectionMatrix),function(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}(se),function(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=1-t[14])}(se),A.setValue(H,`projectionMatrix`,se)):A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,ue.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,!0===e.isOrthographicCamera),D!==e&&(D=e,O=!0,k=!0)}if(i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,ve))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,ve),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,ve),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,ve));let M=n.morphAttributes;M.position===void 0&&M.normal===void 0&&M.color===void 0||Ne.update(i,n,C),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(j.envMap.value=c,j.flipEnvMap.value=c.isCubeTexture&&!1===c.isRenderTargetTexture?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),O&&(A.setValue(H,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&(P=k,(N=j).ambientLightColor.needsUpdate=P,N.lightProbe.needsUpdate=P,N.directionalLights.needsUpdate=P,N.directionalLightShadows.needsUpdate=P,N.pointLights.needsUpdate=P,N.pointLightShadows.needsUpdate=P,N.spotLights.needsUpdate=P,N.spotLightShadows.needsUpdate=P,N.rectAreaLights.needsUpdate=P,N.hemisphereLights.needsUpdate=P),a&&!0===r.fog&&De.refreshFogUniforms(j,a),De.refreshMaterialUniforms(j,r,te,ee,g.state.transmissionRenderTarget[e.id]),Ni.upload(H,rt(v),j,ve));var N,P;if(r.isShaderMaterial&&!0===r.uniformsNeedUpdate&&(Ni.upload(H,rt(v),j,ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Re.update(n,C),Re.bind(n,C)}}return C}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(!0===r.wireframe){if(c=we.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;let h;Le.setup(i,r,s,n,c);let _=Pe;if(c!==null&&(h=Se.get(c),_=Fe,_.setIndex(h)),i.isMesh)!0===r.wireframe?(z.setLineWidth(r.wireframeLinewidth*me()),_.setMode(H.LINES)):_.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*me()),i.isLineSegments?_.setMode(H.LINES):i.isLineLoop?_.setMode(H.LINE_LOOP):_.setMode(H.LINE_STRIP)}else i.isPoints?_.setMode(H.POINTS):i.isSprite&&_.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)_.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(he.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Se.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),g=ke.get(n),g.init(t),v.push(g),n.traverseVisible((function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))})),e!==n&&e.traverseVisible((function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))})),g.setupLights();let r=/* @__PURE__ */ new Set;return e.traverse((function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ke(a,n,e),r.add(a)}else Ke(t,n,e),r.add(t)}})),v.pop(),g=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise((t=>{function n(){r.forEach((function(e){B.get(e).currentProgram.isReady()&&r.delete(e)})),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()}))};let qe=null;function Je(){Xe.stop()}function Ye(){Xe.start()}let Xe=new Gn;function Ze(e,t,n,r){if(!1===e.visible)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)!0===e.autoUpdate&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||re.intersectsSprite(e)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let t=Te.update(e),i=e.material;i.visible&&h.push(e,t,i,n,de.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||re.intersectsObject(e))){let t=Te.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),de.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,de.z,o)}}else i.visible&&h.push(e,t,i,n,de.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ze(i[e],t,n,r)}function Qe(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),!0===ie&&Ae.setGlobalState(y.clippingPlanes,n),r&&z.viewport(O.copy(r)),i.length>0&&et(i,t,n),a.length>0&&et(a,t,n),o.length>0&&et(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function $e(e,t,n,r){if((!0===n.isScene?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new Ce(1,1,{generateMipmaps:!0,type:he.has(`EXT_color_buffer_half_float`)||he.has(`EXT_color_buffer_float`)?1016:1009,minFilter:1008,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:R.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z,o.w);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(j),M=y.getClearAlpha(),M<1&&y.setClearColor(16777215,.5),y.clear(),pe&&Me.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),!0===ie&&Ae.setGlobalState(y.clippingPlanes,r),et(e,n,r),ve.updateMultisampleRenderTarget(a),ve.updateRenderTargetMipmap(a),!1===he.has(`WEBGL_multisampled_render_to_texture`)){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,tt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}!0===e&&(ve.updateMultisampleRenderTarget(a),ve.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(j,M),l!==void 0&&(r.viewport=l),y.toneMapping=c}function et(e,t,n){let r=!0===t.isScene?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&tt(o,t,n,s,c,l)}}function tt(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),!0===i.transparent&&i.side===2&&!1===i.forceSinglePass?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function nt(e,t,n){!0!==t.isScene&&(t=fe);let r=B.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?be:ye).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ge),l=/* @__PURE__ */ new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return it(e,s),u}else s.uniforms=Ee.getUniforms(e),e.onBeforeCompile(s,y),u=Ee.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(e.isShaderMaterial||e.isRawShaderMaterial)&&!0!==e.clipping||(d.clippingPlanes=Ae.uniform),it(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&!0===e.lights}(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function rt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ni.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function it(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}Xe.setAnimationLoop((function(e){qe&&qe(e)})),typeof self<`u`&&Xe.setContext(self),this.setAnimationLoop=function(e){qe=e,Ve.setAnimationLoop(e),e===null?Xe.stop():Xe.start()},Ve.addEventListener(`sessionstart`,Je),Ve.addEventListener(`sessionend`,Ye),this.render=function(e,t){if(t!==void 0&&!0!==t.isCamera)return void console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);if(!0===S)return;if(!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),t.parent===null&&!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),!0===Ve.enabled&&!0===Ve.isPresenting&&(!0===Ve.cameraAutoUpdate&&Ve.updateCamera(t),t=Ve.getCamera()),!0===e.isScene&&e.onBeforeRender(y,e,t,T),g=ke.get(e,v.length),g.init(t),v.push(g),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),re.setFromProjectionMatrix(le),ae=this.localClippingEnabled,ie=Ae.init(this.clippingPlanes,ae),h=Oe.get(e,_.length),h.init(),_.push(h),!0===Ve.enabled&&!0===Ve.isPresenting){let e=y.xr.getDepthSensingMesh();e!==null&&Ze(e,t,-1/0,y.sortObjects)}Ze(e,t,0,y.sortObjects),h.finish(),!0===y.sortObjects&&h.sort(P,F),pe=!1===Ve.enabled||!1===Ve.isPresenting||!1===Ve.hasDepthSensing(),pe&&Me.addToRenderList(h,e),this.info.render.frame++,!0===ie&&Ae.beginShadows();let n=g.state.shadowsArray;je.render(n,e,t),!0===ie&&Ae.endShadows(),!0===this.info.autoReset&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)$e(r,i,e,n[t]);pe&&Me.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Qe(h,e,r,r.viewport)}}else i.length>0&&$e(r,i,e,t),pe&&Me.render(e),Qe(h,e,t);T!==null&&(ve.updateMultisampleRenderTarget(T),ve.updateRenderTargetMipmap(T)),!0===e.isScene&&e.onAfterRender(y,e,t),Le.resetDefaultState(),E=-1,D=null,v.pop(),v.length>0?(g=v[v.length-1],!0===ie&&Ae.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(e,t,n){B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=n;let r=B.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||!0===he.has(`WEBGL_multisampled_render_to_texture`)&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){T=e,C=t,w=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=B.get(e);if(s.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(H.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ve.setupRenderTarget(e);else if(s.__hasExternalTextures)ve.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ve.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&!1===ve.useMultisampledRTT(e)?B.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),A=e.scissorTest}else O.copy(ne).multiplyScalar(te).floor(),k.copy(I).multiplyScalar(te).floor(),A=L;if(z.bindFramebuffer(H.FRAMEBUFFER,i)&&r&&z.drawBuffers(e,i),z.viewport(O),z.scissor(k),z.setScissorTest(A),a){let r=B.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=B.get(e.texture),i=t||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}E=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!e||!e.isWebGLRenderTarget)return void console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){z.bindFramebuffer(H.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!ge.textureFormatReadable(s))return void console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);if(!ge.textureTypeReadable(c))return void console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,Ie.convert(s),Ie.convert(c),a)}finally{let e=T===null?null:B.get(T).__webglFramebuffer;z.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!e||!e.isWebGLRenderTarget)throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!ge.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ge.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(H.FRAMEBUFFER,s);let e=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,e),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,Ie.convert(c),Ie.convert(l),0);let o=T===null?null:B.get(T).__webglFramebuffer;z.bindFramebuffer(H.FRAMEBUFFER,o);let u=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await function(e,t,n){return new Promise((function(r,i){setTimeout((function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}),n)}))}(H,u,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,e),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.deleteBuffer(e),H.deleteSync(u),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){!0!==e.isTexture&&(ce(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ve.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0){let a,o,s,c,l,u,d,f,p;!0!==e.isTexture&&(ce(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],i=arguments[3]||0,n=null);let m=e.isCompressedTexture?e.mipmaps[i]:e.image;n===null?(a=m.width,o=m.height,s=m.depth||1,c=0,l=0,u=0):(a=n.max.x-n.min.x,o=n.max.y-n.min.y,s=n.isBox3?n.max.z-n.min.z:1,c=n.min.x,l=n.min.y,u=n.isBox3?n.min.z:0),r===null?(d=0,f=0,p=0):(d=r.x,f=r.y,p=r.z);let h=Ie.convert(t.format),g=Ie.convert(t.type),_;t.isData3DTexture?(ve.setTexture3D(t,0),_=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ve.setTexture2DArray(t,0),_=H.TEXTURE_2D_ARRAY):(ve.setTexture2D(t,0),_=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let v=H.getParameter(H.UNPACK_ROW_LENGTH),y=H.getParameter(H.UNPACK_IMAGE_HEIGHT),b=H.getParameter(H.UNPACK_SKIP_PIXELS),x=H.getParameter(H.UNPACK_SKIP_ROWS),S=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,m.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,m.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,c),H.pixelStorei(H.UNPACK_SKIP_ROWS,l),H.pixelStorei(H.UNPACK_SKIP_IMAGES,u);let C=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isRenderTargetTexture||e.isDepthTexture){let n=B.get(e),r=B.get(t),m=B.get(n.__renderTarget),h=B.get(r.__renderTarget);z.bindFramebuffer(H.READ_FRAMEBUFFER,m.__webglFramebuffer),z.bindFramebuffer(H.DRAW_FRAMEBUFFER,h.__webglFramebuffer);for(let n=0;n<s;n++)C&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,u+n),e.isDepthTexture?(w&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,B.get(t).__webglTexture,i,p+n),H.blitFramebuffer(c,l,a,o,d,f,a,o,H.DEPTH_BUFFER_BIT,H.NEAREST)):w?H.copyTexSubImage3D(_,i,d,f,p+n,c,l,a,o):H.copyTexSubImage2D(_,i,d,f,p+n,c,l,a,o);z.bindFramebuffer(H.READ_FRAMEBUFFER,null),z.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(_,i,d,f,p,a,o,s,h,m.data):H.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,i,d,f,a,o,h,g,m.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,i,d,f,m.width,m.height,h,m.data):H.texSubImage2D(H.TEXTURE_2D,i,d,f,a,o,h,g,m);H.pixelStorei(H.UNPACK_ROW_LENGTH,v),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,y),H.pixelStorei(H.UNPACK_SKIP_PIXELS,b),H.pixelStorei(H.UNPACK_SKIP_ROWS,x),H.pixelStorei(H.UNPACK_SKIP_IMAGES,S),i===0&&t.generateMipmaps&&H.generateMipmap(_),z.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return!0!==e.isTexture&&(ce(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),ce(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ve.setTextureCube(e,0):e.isData3DTexture?ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ve.setTexture2DArray(e,0):ve.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){C=0,w=0,T=null,z.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return E}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=R._getDrawingBufferColorSpace(e),t.unpackColorSpace=R._getUnpackColorSpace()}},Pa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fa=class extends Dt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ut,this.environmentIntensity=1,this.environmentRotation=new ut,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ia=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=T,this.updateRanges=[],this.version=0,this.uuid=M()}onUploadCallback(){}set needsUpdate(e){!0===e&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=M()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=M()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};const La=new V;var Ra=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix4(e),this.setXYZ(t,La.x,La.y,La.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyNormalMatrix(e),this.setXYZ(t,La.x,La.y,La.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.transformDirection(e),this.setXYZ(t,La.x,La.y,La.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=P(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=F(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=F(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=F(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=F(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=F(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=P(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=P(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=P(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=P(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=F(t,this.array),n=F(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=F(t,this.array),n=F(n,this.array),r=F(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=F(t,this.array),n=F(n,this.array),r=F(r,this.array),i=F(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new $t(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};new V,new V,new V,new I,new I,new U,new V,new V,new V,new I,new I,new I,new V,new V,new V,new xe,new xe,new V,new U,new V,new Ke,new U,new et;var za=class extends be{constructor(e=null,t=1,n=1,r,i,a,o,s,c=1003,l=1003,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};new U,new U;var Ba=class extends $t{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};const Va=new U,Ha=new U,Ua=[],Wa=new ke,Ga=new U,Ka=new Sn,qa=new Ke;var Ja=class extends Sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ga)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ke),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),Wa.copy(e.boundingBox).applyMatrix4(Va),this.boundingBox.union(Wa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ke),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),qa.copy(e.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(n),!1!==e.ray.intersectsSphere(qa)))for(let i=0;i<r;i++){this.getMatrixAt(i,Va),Ha.multiplyMatrices(n,Va),Ka.matrixWorld=Ha,Ka.raycast(e,Ua);for(let e=0,n=Ua.length;e<n;e++){let n=Ua[e];n.instanceId=i,n.object=this,t.push(n)}Ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new za(new Float32Array(r*this.count),r,this.count,1028,1015));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Ya=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}};new U,new W(1,1,1),new Wn,new ke,new Ke,new V,new V,new V,new Ya,new Sn,new V,new V,new U,new et,new Ke,new V,new V,new V,new V,new U,new et,new Ke,new V;var Xa=class extends be{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Za=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o,s=0,c=i-1;for(;s<=c;)if(r=Math.floor(s+(c-s)/2),o=n[r]-a,o<0)s=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(i-1);let l=n[r];return(r+(a-l)/(n[r+1]-l))/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new I:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,r=[],i=[],a=[],o=new V,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(N(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(!0===t){let t=Math.acos(N(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qa=class extends Za{constructor(e=0,t=0,n=1,r=1,i=0,a=2*Math.PI,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=t,r=2*Math.PI,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),!0!==this.aClockwise||a||(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends Qa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function eo(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i;return e+t*i+n*a+a*i*r}}}const to=new V,no=new eo,ro=new eo,io=new eo;var ao=class extends Za{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o,s,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/i)+1)*i:l===0&&c===i-1&&(c=i-2,l=1),this.closed||c>0?o=r[(c-1)%i]:(to.subVectors(r[0],r[1]).add(r[0]),o=to);let u=r[c%i],d=r[(c+1)%i];if(this.closed||c+2<i?s=r[(c+2)%i]:(to.subVectors(r[i-1],r[i-2]).add(r[i-1]),s=to),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=o.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(s)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),no.initNonuniformCatmullRom(o.x,u.x,d.x,s.x,t,n,r),ro.initNonuniformCatmullRom(o.y,u.y,d.y,s.y,t,n,r),io.initNonuniformCatmullRom(o.z,u.z,d.z,s.z,t,n,r)}else this.curveType===`catmullrom`&&(no.initCatmullRom(o.x,u.x,d.x,s.x,this.tension),ro.initCatmullRom(o.y,u.y,d.y,s.y,this.tension),io.initCatmullRom(o.z,u.z,d.z,s.z,this.tension));return n.set(no.calc(l),ro.calc(l),io.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oo(e,t,n,r,i){let a=.5*(r-t),o=.5*(i-n),s=e*e;return(2*n-2*r+a+o)*(e*s)+(-3*n+3*r-2*a-o)*s+a*e+n}function so(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function co(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var lo=class extends Za{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(co(e,r.x,i.x,a.x,o.x),co(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Za{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(co(e,r.x,i.x,a.x,o.x),co(e,r.y,i.y,a.y,o.y),co(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Za{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Za{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Za{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(so(e,r.x,i.x,a.x),so(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Za{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(so(e,r.x,i.x,a.x),so(e,r.y,i.y,a.y),so(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Za{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(oo(o,s.x,c.x,l.x,u.x),oo(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},_o=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:ao,CubicBezierCurve:lo,CubicBezierCurve3:uo,EllipseCurve:Qa,LineCurve:fo,LineCurve3:po,QuadraticBezierCurve:mo,QuadraticBezierCurve3:ho,SplineCurve:go}),vo=class extends Za{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=!0===e.isVector2?`LineCurve`:`LineCurve3`;this.curves.push(new _o[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _o[n.type]().fromJSON(n))}return this}},yo=class extends vo{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new mo(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new lo(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new go([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Qa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bo=class e extends un{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=N(r,0,2*Math.PI);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new I,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=1*g,f.y=-h,f.z=0*g,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=1*g,f.y=-h,f.z=0*g,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xo=class e extends bo{constructor(e=1,t=1,n=4,r=8){let i=new yo;i.absarc(0,-t/2,e,1.5*Math.PI,0),i.absarc(0,t/2,e,0,.5*Math.PI),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},So=class e extends un{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Co=class e extends un{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=2*Math.PI){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;function _(n){let i=p,a=new I,m=new V,_=0,v=!0===n?e:t,y=!0===n?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=.5*n+.5,a.y=.5*i*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;!0===n?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,!0===n?1:2),g+=_}(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),!1===a&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=class e extends Co{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class e extends un{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)a[r][e]=e===0&&r===i?o:o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=3*t;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let n=0;n<i.length;n+=3){e.x=i[n+0],e.y=i[n+1],e.z=i[n+2];let r=u(e)/2/Math.PI+.5,o=(t=e,Math.atan2(-t.y,Math.sqrt(t.x*t.x+t.z*t.z))/Math.PI+.5);a.push(r,1-o)}var t;(function(){let e=new V,t=new V,n=new V,r=new V,o=new I,s=new I,c=new I;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Eo=class e extends To{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};const Do=new V,Oo=new V,ko=new V,Ao=new Vt;var jo=class extends un{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(A*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u={},d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Ao;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Ao.getNormal(ko),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Ao[c[e]],o=Ao[c[t]],f=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(ko.dot(u[p].normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u[p]=null):f in u||(u[f]={index0:s[e],index1:s[t],normal:ko.clone()})}}for(let e in u)if(u[e]){let{index0:t,index1:n}=u[e];Do.fromBufferAttribute(a,t),Oo.fromBufferAttribute(a,n),d.push(Do.x,Do.y,Do.z),d.push(Oo.x,Oo.y,Oo.z)}this.setAttribute(`position`,new G(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Mo=class extends yo{constructor(e){super(e),this.uuid=M(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new yo().fromJSON(n))}return this}};const No=function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Po(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=function(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=Po(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(Go(l));for(i.sort(Vo),a=0;a<i.length;a++)n=Ho(i[a],n);return n}(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return Io(a,o,n,s,c,p,0),o};function Po(e,t,n,r,i){let a,o;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(a=t;a<n;a+=r)o=ts(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=ts(a,e[a],e[a+1],o);return o&&Yo(o,o.next)&&(ns(o),o=o.next),o}function Fo(e,t){if(!e)return e;t||=e;let n,r=e;do if(n=!1,r.steiner||!Yo(r,r.next)&&Jo(r.prev,r,r.next)!==0)r=r.next;else{if(ns(r),r=t=r.prev,r===r.next)break;n=!0}while(n||r!==t);return t}function Io(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Wo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1)}(i)}(e,r,i,a);let s,c,l=e;for(;e.prev!==e.next;)if(s=e.prev,c=e.next,a?Ro(e,r,i,a):Lo(e))t.push(s.i/n|0),t.push(e.i/n|0),t.push(c.i/n|0),ns(e),e=c.next,l=c.next;else if((e=c)===l){o?o===1?Io(e=zo(Fo(e),t,n),t,n,r,i,a,2):o===2&&Bo(e,t,n,r,i,a):Io(Fo(e),t,n,r,i,a,1);break}}function Lo(e){let t=e.prev,n=e,r=e.next;if(Jo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ko(i,s,a,c,o,l,m.x,m.y)&&Jo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ro(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Jo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=Wo(p,m,t,n,r),v=Wo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ko(s,u,c,d,l,f,y.x,y.y)&&Jo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ko(s,u,c,d,l,f,b.x,b.y)&&Jo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ko(s,u,c,d,l,f,y.x,y.y)&&Jo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ko(s,u,c,d,l,f,b.x,b.y)&&Jo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function zo(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!Yo(i,a)&&Xo(i,r,r.next,a)&&$o(i,a)&&$o(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),ns(r),ns(r.next),r=e=a),r=r.next}while(r!==e);return Fo(r)}function Bo(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&qo(o,e)){let s=es(o,e);o=Fo(o,o.next),s=Fo(s,s.next),Io(o,t,n,r,i,a,0),Io(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Vo(e,t){return e.x-t.x}function Ho(e,t){let n=function(e,t){let n,r=t,i=-1/0,a=e.x,o=e.y;do{if(o<=r.y&&o>=r.next.y&&r.next.y!==r.y){let e=r.x+(o-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(e<=a&&e>i&&(i=e,n=r.x<r.next.x?r:r.next,e===a))return n}r=r.next}while(r!==t);if(!n)return null;let s=n,c=n.x,l=n.y,u,d=1/0;r=n;do a>=r.x&&r.x>=c&&a!==r.x&&Ko(o<l?a:i,o,c,l,o<l?i:a,o,r.x,r.y)&&(u=Math.abs(o-r.y)/(a-r.x),$o(r,e)&&(u<d||u===d&&(r.x>n.x||r.x===n.x&&Uo(n,r)))&&(n=r,d=u)),r=r.next;while(r!==s);return n}(e,t);if(!n)return t;let r=es(n,e);return Fo(r,r.next),Fo(n,n.next)}function Uo(e,t){return Jo(e.prev,e,t.prev)<0&&Jo(t.next,e,e.next)<0}function Wo(e,t,n,r,i){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-r)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Go(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ko(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function qo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Xo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&($o(e,t)&&$o(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Jo(e.prev,e,t.prev)||Jo(e,t.prev,t))||Yo(e,t)&&Jo(e.prev,e,e.next)>0&&Jo(t.prev,t,t.next)>0)}function Jo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Yo(e,t){return e.x===t.x&&e.y===t.y}function Xo(e,t,n,r){let i=Qo(Jo(e,t,n)),a=Qo(Jo(e,t,r)),o=Qo(Jo(n,r,e)),s=Qo(Jo(n,r,t));return i!==a&&o!==s||!(i!==0||!Zo(e,n,t))||!(a!==0||!Zo(e,r,t))||!(o!==0||!Zo(n,e,r))||!(s!==0||!Zo(n,t,r))}function Zo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Qo(e){return e>0?1:e<0?-1:0}function $o(e,t){return Jo(e.prev,e,e.next)<0?Jo(e,t,e.next)>=0&&Jo(e,e.prev,t)>=0:Jo(e,t,e.prev)<0||Jo(e,e.next,t)<0}function es(e,t){let n=new rs(e.i,e.x,e.y),r=new rs(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ts(e,t,n,r){let i=new rs(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ns(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rs(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var is=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return .5*n}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];as(e),os(n,e);let a=e.length;t.forEach(as);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,os(n,t[e]);let o=No(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function as(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function os(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ss=class e extends un{constructor(e=new Mo([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cs:t.UVGenerator,g,_,v,y,b,x=!1;m&&(g=m.getSpacedPoints(s),x=!0,l=!1,_=m.computeFrenetFrames(s,!1),v=new V,y=new V,b=new V),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!is.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];is.isClockWise(t)&&(w[e]=t.reverse())}}let T=is.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length,k=T.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=((n.x-l/f-p)*l-(n.y+c/f-m)*c)/(o*l-s*c);r=p+o*h-e.x,i=m+s*h-e.y;let g=r*r+i*i;if(g<=2)return new I(r,i);a=Math.sqrt(g/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new I(r/a,i/a)}let j=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(E[e],E[n],E[r]);let M=[],N,ee=j.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);F(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);F(i.x,i.y,-n)}}}let te=d+f;for(let e=0;e<O;e++){let t=l?D(C[e],ee[e],te):C[e];x?(y.copy(_.normals[0]).multiplyScalar(t.x),v.copy(_.binormals[0]).multiplyScalar(t.y),b.copy(g[0]).add(y).add(v),F(b.x,b.y,b.z)):F(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?D(C[t],ee[t],te):C[t];x?(y.copy(_.normals[e]).multiplyScalar(n.x),v.copy(_.binormals[e]).multiplyScalar(n.y),b.copy(g[e]).add(y).add(v),F(b.x,b.y,b.z)):F(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);F(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);x?F(i.x,i.y+g[s-1].y,g[s-1].x+n):F(i.x,i.y,c+n)}}}function P(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+2*p;e<n;e++){let n=O*e,a=O*(e+1);L(t+r+n,t+i+n,t+i+a,t+r+a)}}}function F(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){re(e),re(t),re(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function L(e,t,i,a){re(e),re(t),re(a),re(t),re(i),re(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function re(e){r.push(a[3*e+0]),r.push(a[3*e+1]),r.push(a[3*e+2])}function ie(e){i.push(e.x),i.push(e.y)}(function(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<k;e++){let n=T[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+2*p,t=O*e;for(let e=0;e<k;e++){let n=T[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<k;e++){let t=T[e];ne(t[2],t[1],t[0])}for(let e=0;e<k;e++){let t=T[e];ne(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;P(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];P(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}()}this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _o[i.type]().fromJSON(i)),new e(r,t.options)}};const cs={generateTopUV:function(e,t,n,r,i){let a=t[3*n],o=t[3*n+1],s=t[3*r],c=t[3*r+1],l=t[3*i],u=t[3*i+1];return[new I(a,o),new I(s,c),new I(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[3*n],s=t[3*n+1],c=t[3*n+2],l=t[3*r],u=t[3*r+1],d=t[3*r+2],f=t[3*i],p=t[3*i+1],m=t[3*i+2],h=t[3*a],g=t[3*a+1],_=t[3*a+2];return Math.abs(s-u)<Math.abs(o-l)?[new I(o,1-c),new I(l,1-d),new I(f,1-m),new I(h,1-_)]:[new I(s,1-c),new I(u,1-d),new I(p,1-m),new I(g,1-_)]}};var ls=class e extends To{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},us=class e extends To{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ds=class e extends un{constructor(e=.5,t=1,n=32,r=1,i=0,a=2*Math.PI){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new V,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fs=class e extends un{constructor(e=new Mo([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(!1===Array.isArray(e))c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;!1===is.isClockWise(l)&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];!0===is.isClockWise(t)&&(u[e]=t.reverse())}let d=is.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},ps=class e extends un{constructor(e=1,t=32,n=16,r=0,i=2*Math.PI,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ms=class e extends To{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hs=class e extends un{constructor(e=1,t=.4,n=12,r=48,i=2*Math.PI){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new V,u=new V,d=new V;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},gs=class e extends un{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new V,d=new V,f=new V,p=new V,m=new V,h=new V,g=new V;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},_s=class e extends un{constructor(e=new ho(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new I,l=new V,u=[],d=[],f=[],p=[];function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}(function(){for(let e=0;e<t;e++)m(e);m(!1===i?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},vs=class extends un{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=/* @__PURE__ */ new Set,r=new V,i=new V;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start;for(let e=l,s=l+c.count;e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),!0===ys(r,i,n)&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),!0===ys(r,i,n)&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new G(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ys(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return!0!==n.has(r)&&!0!==n.has(i)&&(n.add(r),n.add(i),!0)}Object.freeze({__proto__:null,BoxGeometry:wn,CapsuleGeometry:xo,CircleGeometry:So,ConeGeometry:wo,CylinderGeometry:Co,DodecahedronGeometry:Eo,EdgesGeometry:jo,ExtrudeGeometry:ss,IcosahedronGeometry:ls,LatheGeometry:bo,OctahedronGeometry:us,PlaneGeometry:qn,PolyhedronGeometry:To,RingGeometry:ds,ShapeGeometry:fs,SphereGeometry:ps,TetrahedronGeometry:ms,TorusGeometry:hs,TorusKnotGeometry:gs,TubeGeometry:_s,WireframeGeometry:vs});var bs=class extends Jt{static get type(){return`MeshStandardMaterial`}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function xs(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ss(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Cs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=i)break t;{let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break e}a=n,n=0}}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ws=class extends Cs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_,endingEnd:_}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case v:i=e,o=2*t-n;break;case y:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case v:a=e,s=2*n-t;break;case y:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=.5*(n-t),l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ts=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Es=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ds=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ws(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case m:t=this.InterpolantFactoryMethodDiscrete;break;case h:t=this.InterpolantFactoryMethodLinear;break;case g:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(t);this.setInterpolation(this.DefaultInterpolation)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return m;case this.InterpolantFactoryMethodLinear:return h;case this.InterpolantFactoryMethodSmooth:return g}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ss(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===g,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Ds.prototype.TimeBufferType=Float32Array,Ds.prototype.ValueBufferType=Float32Array,Ds.prototype.DefaultInterpolation=h;var Os=class extends Ds{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName=`bool`,Os.prototype.ValueBufferType=Array,Os.prototype.DefaultInterpolation=m,Os.prototype.InterpolantFactoryMethodLinear=void 0,Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Ds{};ks.prototype.ValueTypeName=`color`;var As=class extends Ds{};As.prototype.ValueTypeName=`number`;var js=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ee.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ms=class extends Ds{InterpolantFactoryMethodLinear(e){return new js(this.times,this.values,this.getValueSize(),e)}};Ms.prototype.ValueTypeName=`quaternion`,Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Ds{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName=`string`,Ns.prototype.ValueBufferType=Array,Ns.prototype.DefaultInterpolation=m,Ns.prototype.InterpolantFactoryMethodLinear=void 0,Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Ds{};Ps.prototype.ValueTypeName=`vector`,new class{constructor(e,t,n){let r=this,i,a=!1,o=0,s=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){s++,!1===a&&r.onStart!==void 0&&r.onStart(e,o,s),a=!0},this.itemEnd=function(e){o++,r.onProgress!==void 0&&r.onProgress(e,o,s),o===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return i?i(e):e},this.setURLModifier=function(e){return i=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}};var Fs=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Is=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};const Ls=new U,Rs=new V,zs=new V;var Bs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Rs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rs),zs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zs),t.updateMatrixWorld(),Ls.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ls),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ls)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};new U,new V,new V;var Vs=class extends Bs{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Vs}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};new U,new U,new U;var Us=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ws(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ws();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ws(){return performance.now()}new V,new Ee,new V,new V,new V,new Ee,new V,new V;const Gs=`\\[\\]\\.:\\/`,Ks=RegExp(`[`+Gs+`]`,`g`),qs=`[^`+Gs.replace(`\\.`,``)+`]`,Js=RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)`+`(WCOD+)?`.replace(`WCOD`,qs)+`(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),Ys=[`material`,`materials`,`bones`,`map`];var Xs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ks,``)}static parseTrackName(e){let t=Js.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ys.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material)return void console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);if(!t.material.materials)return void console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);t=t.material.materials;break;case`bones`:if(!t.skeleton)return void console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material)return void console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);if(!t.material.map)return void console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);t=t.material.map;break;default:if(t[r]===void 0)return void console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);t=t[r]}if(e!==void 0){if(t[e]===void 0)return void console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry)return void console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);if(!t.geometry.morphAttributes)return void console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xs.Composite=class{constructor(e,t,n){let r=n||Xs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xs.prototype.GetterByBindingType=[Xs.prototype._getValue_direct,Xs.prototype._getValue_array,Xs.prototype._getValue_arrayElement,Xs.prototype._getValue_toArray],Xs.prototype.SetterByBindingTypeAndVersioning=[[Xs.prototype._setValue_direct,Xs.prototype._setValue_direct_setNeedsUpdate,Xs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xs.prototype._setValue_array,Xs.prototype._setValue_array_setNeedsUpdate,Xs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xs.prototype._setValue_arrayElement,Xs.prototype._setValue_arrayElement_setNeedsUpdate,Xs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xs.prototype._setValue_fromArray,Xs.prototype._setValue_fromArray_setNeedsUpdate,Xs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Zs=new U;var Qs=class{constructor(e,t,n=0,r=1/0){this.ray=new et(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Zs.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zs),this}intersectObject(e,t=!0,n=[]){return ec(e,this,n,t),n.sort($s),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ec(e[r],this,n,t);return n.sort($s),n}};function $s(e,t){return e.distance-t.distance}function ec(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&!1===e.raycast(t,n)&&(i=!1),!0===i&&!0===r){let r=e.children;for(let e=0,i=r.length;e<i;e++)ec(r[e],t,n,!0)}}var tc=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=Math.max(e,Math.min(Math.PI-e,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(N(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};new I,new V,new V,new V,new V,new U,new U,new V,new W,new W,new V,new V,new V,new V,new An,new ke,new V;var nc=class extends D{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`170`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`170`);const rc={type:`change`},ic={type:`start`},ac={type:`end`},oc=new et,sc=new Vn,cc=Math.cos(70*ne.DEG2RAD),lc=new V,uc=2*Math.PI,dc={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fc=1e-6;var pc=class extends nc{constructor(n,r=null){super(n,r),this.state=dc.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Ee,this._lastTargetPosition=new V,this._quat=new Ee().setFromUnitVectors(n.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tc,this._sphericalDelta=new tc,this._scale=1,this._panOffset=new V,this._rotateStart=new I,this._rotateEnd=new I,this._rotateDelta=new I,this._panStart=new I,this._panEnd=new I,this._panDelta=new I,this._dollyStart=new I,this._dollyEnd=new I,this._dollyDelta=new I,this._dollyDirection=new V,this._mouse=new I,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hc.bind(this),this._onPointerDown=mc.bind(this),this._onPointerUp=gc.bind(this),this._onContextMenu=Cc.bind(this),this._onMouseWheel=yc.bind(this),this._onKeyDown=bc.bind(this),this._onTouchStart=xc.bind(this),this._onTouchMove=Sc.bind(this),this._onMouseDown=_c.bind(this),this._onMouseMove=vc.bind(this),this._interceptControlDown=wc.bind(this),this._interceptControlUp=Tc.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rc),this.update(),this.state=dc.NONE}update(e=null){let t=this.object.position;lc.copy(t).sub(this.target),lc.applyQuaternion(this._quat),this._spherical.setFromVector3(lc),this.autoRotate&&this.state===dc.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=uc:n>Math.PI&&(n-=uc),r<-Math.PI?r+=uc:r>Math.PI&&(r-=uc),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(lc.setFromSpherical(this._spherical),lc.applyQuaternion(this._quatInverse),t.copy(this.target).add(lc),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=lc.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new V(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new V(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=lc.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(oc.origin.copy(this.object.position),oc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oc.direction))<cc?this.object.lookAt(this.target):(sc.setFromNormalAndCoplanarPoint(this.object.up,this.target),oc.intersectPlane(sc,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>fc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fc||this._lastTargetPosition.distanceToSquared(this.target)>fc?(this.dispatchEvent(rc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?uc/60/60*this.autoRotateSpeed:uc/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){lc.setFromMatrixColumn(t,0),lc.multiplyScalar(-e),this._panOffset.add(lc)}_panUp(e,t){this.screenSpacePanning===!0?lc.setFromMatrixColumn(t,1):(lc.setFromMatrixColumn(t,0),lc.crossVectors(this.object.up,lc)),lc.multiplyScalar(e),this._panOffset.add(lc)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;lc.copy(r).sub(this.target);let i=lc.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(uc*this._rotateDelta.x/t.clientHeight),this._rotateUp(uc*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(uc*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-uc*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(uc*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-uc*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(uc*this._rotateDelta.x/t.clientHeight),this._rotateUp(uc*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new I,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function mc(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener(`pointermove`,this._onPointerMove),this.domElement.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e)))}function hc(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function gc(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(ac),this.state=dc.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function _c(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=dc.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=dc.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=dc.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=dc.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=dc.PAN}break;default:this.state=dc.NONE}this.state!==dc.NONE&&this.dispatchEvent(ic)}function vc(e){switch(this.state){case dc.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case dc.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case dc.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function yc(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===dc.NONE&&(e.preventDefault(),this.dispatchEvent(ic),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ac))}function bc(e){this.enabled!==!1&&this.enablePan!==!1&&this._handleKeyDown(e)}function xc(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=dc.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=dc.TOUCH_PAN;break;default:this.state=dc.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=dc.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=dc.TOUCH_DOLLY_ROTATE;break;default:this.state=dc.NONE}break;default:this.state=dc.NONE}this.state!==dc.NONE&&this.dispatchEvent(ic)}function Sc(e){switch(this._trackPointer(e),this.state){case dc.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case dc.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case dc.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case dc.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=dc.NONE}}function Cc(e){this.enabled!==!1&&e.preventDefault()}function wc(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Tc(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Ec(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Dc=(e,t,n)=>new V(e,t,n),Oc=Dc(0,1,0),kc=/* @__PURE__ */ new Map;var Ac=class{constructor(){this.buckets={},this.m=new U,this.nm=new L,this.stack=[],this.tag=`doc`,this.ground=0,this.r=Ec(1948)}in(e,t,n,r,i){this.stack.push(this.m.clone()),this.m.multiply(new U().makeRotationY(r||0).setPosition(e,t,n)),i(),this.m=this.stack.pop()}as(e,t){let n=this.tag;e&&(this.tag=e),t(),this.tag=n}add(e,t,n,r=.05){e.attributes.normal||(e.index&&(e=e.toNonIndexed()),e.computeVertexNormals());let i=e.index&&e.index.array,a=e.attributes.position.array,o=e.attributes.normal.array,s=i?i.length:a.length/3,c=this.bucket(t,s),l=c.a,u=this.m.elements,d=this.nm.getNormalMatrix(this.m).elements,f=this.ground,p=kc.get(n);p||kc.set(n,p=new W(n));let m=1+(this.r()-.5)*2*r,h=p.r*m,g=p.g*m,_=p.b*m,v=c.n;c.n+=s*12;for(let e=0;e<s;e+=3){let t=(i?i[e]:e)*3,n=(i?i[e+1]:e+1)*3,r=(i?i[e+2]:e+2)*3,s=a[n]-a[t],c=a[n+1]-a[t+1],p=a[n+2]-a[t+2],m=a[r]-a[t],y=a[r+1]-a[t+1],b=a[r+2]-a[t+2],x=c*b-p*y,S=p*m-s*b,C=s*y-c*m,w=Math.sqrt(x*x+S*S+C*C)||1;x/=w,S/=w,C/=w;let T=1,E=0,D=0,O=0,k=-1;Math.abs(S)<=.97&&(w=Math.sqrt(x*x+C*C)||1,T=C/w,E=-x/w,D=S*E,O=C*T-x*E,k=-S*T);for(let e=0;e<3;e++){let i=e===0?t:e===1?n:r,s=a[i],c=a[i+1],p=a[i+2],m=o[i],y=o[i+1],b=o[i+2],x=u[1]*s+u[5]*c+u[9]*p+u[13],S=d[0]*m+d[3]*y+d[6]*b,C=d[1]*m+d[4]*y+d[7]*b,w=d[2]*m+d[5]*y+d[8]*b,A=Math.sqrt(S*S+C*C+w*w)||1;l[v++]=u[0]*s+u[4]*c+u[8]*p+u[12],l[v++]=x,l[v++]=u[2]*s+u[6]*c+u[10]*p+u[14],l[v++]=S/A,l[v++]=C/A,l[v++]=w/A,l[v++]=s*T+p*E,l[v++]=s*D+c*O+p*k,l[v++]=x-f,l[v++]=h,l[v++]=g,l[v++]=_}}}bucket(e,t){let n=e+`|`+this.tag,r=this.buckets[n]||(this.buckets[n]={a:/* @__PURE__ */ new Float32Array(49152),n:0}),i=r.n+t*12;if(i>r.a.length){let e=new Float32Array(Math.max(i,r.a.length*2));e.set(r.a.subarray(0,r.n)),r.a=e}return r}box(e,t,n,r,i,a,o,s,c){let l=new wn(r,i,a);l.translate(e,t+i/2,n),this.add(l,o,s,c)}cyl(e,t,n,r,i,a,o,s,c=12,l){let u=new Co(i,r,a,c);u.translate(e,t+a/2,n),this.add(u,o,s,l)}ball(e,t,n,r,i,a,o=1,s=10){let c=new ps(r,s,Math.max(6,s*.7|0));c.scale(1,o,1),c.translate(e,t,n),this.add(c,i,a)}plate(e,t,n,r,i=Oc,a){let o=e.map(e=>Dc(...e)),s=o[1].clone().sub(o[0]).cross(o[2].clone().sub(o[0])).normalize();s.dot(i)<0&&(o.reverse(),s.negate());let c=o.map(e=>e.clone().addScaledVector(s,-t)),l=[],u=(e,t,n)=>l.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let e=1;e<o.length-1;e++)u(o[0],o[e],o[e+1]),u(c[0],c[e+1],c[e]);for(let e=0;e<o.length;e++){let t=(e+1)%o.length;u(o[e],c[e],c[t]),u(o[e],c[t],o[t])}let d=new un;d.setAttribute(`position`,new G(l,3)),d.computeVertexNormals(),this.add(d,n,r,a)}shape(e,t,n,r,i,a=10){let o=new ss(e,{depth:n,bevelEnabled:!1,curveSegments:a});o.translate(0,0,t),this.add(o,r,i)}sign(e,t,n,r,i,a=.1){let o=new qn(n,r).toNonIndexed();o.translate(e,t+r/2,a);let s=o.attributes.position,c=o.attributes.uv,l=Dc(),u=new L().getNormalMatrix(this.m),d=Dc(0,0,1).applyMatrix3(u).normalize(),f=this.bucket(`sign:`+i,s.count);for(let e=0;e<s.count;e++,f.n+=12)l.fromBufferAttribute(s,e).applyMatrix4(this.m),f.a.set([l.x,l.y,l.z,d.x,d.y,d.z,c.getX(e),c.getY(e),l.y-this.ground,1,1,1],f.n)}meshes(e,t=72){let n=[],r=[[`position`,0,3],[`normal`,3,3],[`uv`,6,2],[`gy`,8,1],[`color`,9,3]];for(let[i,{a,n:o}]of Object.entries(this.buckets)){let[s,c]=i.split(`|`),l=o/36,u=/* @__PURE__ */ new Map;for(let e=0;e<l;e++){let n=e*36,r=l<1500?0:Math.floor((a[n]+a[n+12]+a[n+24])/3/t+.5)*1e3+Math.floor((a[n+2]+a[n+12+2]+a[n+24+2])/3/t+.5),i=u.get(r);i||u.set(r,i=[]),i.push(n)}for(let t of u.values()){let i=new un,l=u.size===1?a.slice(0,o):new Float32Array(t.length*36);if(u.size>1){let e=0;for(let n of t)for(let t=n,r=n+36;t<r;t++)l[e++]=a[t]}let d=new Ia(l,12);for(let[e,t,n]of r)i.setAttribute(e,new Ra(d,n,t));let f=new Sn(i,e.get(s));f.castShadow=f.receiveShadow=s!==`clear`,f.userData={tag:c,mat:s},f.matrixAutoUpdate=!1,n.push(f)}}return this.buckets={},n}};function jc(e,t,n,r){let i=n/2,a=new Mo;return a.moveTo(e-i,t),a.lineTo(e+i,t),a.lineTo(e+i,t+r-i),a.absarc(e,t+r-i,i,0,Math.PI,!1),a.lineTo(e-i,t),a}function Mc(e){let t=new Mo;return e.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t.closePath(),t}const Nc=(e,t,n)=>{let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`),e,t),r},Pc=(e,t,r)=>{let i=new Xa(e);return i.wrapS=i.wrapT=n,i.repeat.set(1/t[0],1/t[1]),i.anisotropy=16,r&&(i.colorSpace=b),i};function Fc(e,t,n){return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float gy; varying vec3 wP; varying float vG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
wP = (modelMatrix * vec4(position, 1.)).xyz; vG = gy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 wP; varying float vG; float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`).replace(`#include <color_fragment>`,`#include <color_fragment>\n{ float a = n3(wP * .55), b = n3(wP * 2.3 + 7.), st = n3(vec3(wP.x * 3.1, wP.y * .22, wP.z * 3.1)); ${n} }`)},e.customProgramCacheKey=()=>`weather-`+t,e}function Ic(e){let t=2048,n=1344,r=[4.8,3.2],i=[],a=Ec(31);for(let e=0;e<48;e++)for(let t=0;t<20;t++)i.push([(t+e%2/2)*102.4+a()*2,e*28+a()*.8,97.4-a()*2,23.6-a(),a(),a()]);let o=(e,n)=>i.forEach(r=>{n(r),e.fillRect(r[0],r[1],r[2],r[3]),r[0]+r[2]>t&&e.fillRect(r[0]-t,r[1],r[2],r[3])}),s=Nc(t,n,e=>{e.fillStyle=`#8d7a6b`,e.fillRect(0,0,t,n),o(e,t=>{let n=.84+t[5]*.3;e.fillStyle=`rgb(${(t[4]<.17?[98,60,52]:t[4]<.3?[168,100,74]:t[4]<.5?[138,80,64]:[152,89,69]).map(e=>e*n|0)})`});for(let r=0;r<26e3;r++)e.globalAlpha=.16,e.fillStyle=a()>.5?`#3f2620`:`#d29a7c`,e.fillRect(a()*t,a()*n,1+a()*3,1+a()*2)}),c=Nc(t,n,e=>{e.fillStyle=`#4a4a4a`,e.fillRect(0,0,t,n),o(e,t=>{let n=188+t[5]*60|0;e.fillStyle=`rgb(${n},${n},${n})`});for(let r=0;r<2e4;r++)e.globalAlpha=.18,e.fillStyle=a()>.5?`#000`:`#fff`,e.fillRect(a()*t,a()*n,1+a()*3,1+a()*2)}),l=`diffuseColor.rgb *= mix(.8, 1.13, a) * mix(.93, 1.06, b); diffuseColor.rgb *= 1. - .16 * smoothstep(.55, .9, st); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.74, .72, .7), smoothstep(3.6, 1.4, vG + b) * .7);`;e.set(`chbrick`,Fc(new bs({map:Pc(s,r,!0),bumpMap:Pc(c,r),bumpScale:1.5,vertexColors:!0,roughness:.93}),`brick`,l)),e.set(`fired`,Fc(new bs({vertexColors:!0,roughness:.93}),`brick`,l));let u=1024,d=Ec(8),f=Array.from({length:16},()=>[d(),d()*90,d()*90]),p=(e,t,n)=>Math.sin(e*.045+n)*Math.cos(t*.06-n*1.7)+.6*Math.sin(e*.11-t*.05+n*3)+.4*Math.cos(t*.17+e*.06+n*5),m=e=>Nc(u,512,t=>{let n=t.createImageData(u,512),r=n.data;for(let t=0;t<512;t++){let n=t>>7;for(let i=0;i<u;i++){let a=(i+n%2*128)%u,o=a>>8,s=f[n*4+o],c=a&255,l=t&127,m=Math.min(c,255-c,l,127-l),h=(t*u+i)*4,g=e(p(c,l,s[1]),m,s[0],d());r[h]=g[0],r[h+1]=g[1],r[h+2]=g[2],r[h+3]=255}}t.putImageData(n,0,0)});e.set(`rock`,Fc(new bs({map:Pc(m((e,t,n,r)=>{let i=(t<3?.74:1)*(.86+n*.16+e*.035+r*.06);return[226*i,220*i,206*i]}),[2.4,1.2],!0),bumpMap:Pc(m((e,t,n,r)=>{let i=t<3?40:110+Math.min(t,26)*2.6+e*26+r*10;return[i,i,i]}),[2.4,1.2]),bumpScale:3,vertexColors:!0,roughness:.96}),`rock`,`diffuseColor.rgb *= mix(.84, 1.08, a); diffuseColor.rgb *= 1. - .2 * smoothstep(.5, .9, st); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.7, .7, .62), smoothstep(.9, .1, vG - b * .4) * .8);`)),e.set(`cement`,Fc(new bs({vertexColors:!0,roughness:.94}),`cement`,`diffuseColor.rgb *= mix(.86, 1.04, a) * mix(.95, 1.04, b) * mix(.96, 1.03, n3(wP * 19.)); diffuseColor.rgb *= 1. - .07 * smoothstep(.55, .9, st); diffuseColor.rgb *= mix(vec3(1.), vec3(.78, .78, .7), smoothstep(.7, .0, vG) * .8);`)),e.set(`trim`,Fc(new bs({vertexColors:!0,roughness:.66}),`trim`,`diffuseColor.rgb *= mix(.92, 1.03, a); diffuseColor.rgb *= 1. - vec3(.13, .15, .19) * smoothstep(.56, .92, st);`));let h=Nc(256,256,e=>{let t=Ec(4);e.fillStyle=`#808080`,e.fillRect(0,0,256,256);for(let n=0;n<160;n++){let r=t()*256,i=t()*256,a=20+t()*46;for(let t of[-256,0,256])for(let o of[-256,0,256]){let s=e.createRadialGradient(r+t,i+o,0,r+t,i+o,a);s.addColorStop(0,n%2?`rgba(255,255,255,.12)`:`rgba(0,0,0,.12)`),s.addColorStop(1,`rgba(128,128,128,0)`),e.fillStyle=s,e.fillRect(0,0,256,256)}}});e.set(`pane`,new bs({vertexColors:!0,roughness:.07,metalness:.82,bumpMap:Pc(h,[1.3,1.3]),bumpScale:.5,envMapIntensity:1.7}))}const Lc=`#ece8dc`,Rc=`#5a6870`,zc=(e,t,n,r,i,a=i)=>{let o=jc(e,t,n,r);return o.holes.push(jc(e,t+a,n-2*i,r-i-a)),o},Bc=(e,t,n,r,i=0,a=Math.PI)=>{let o=new Mo;return o.absarc(e,t,r,i,a,!1),o.absarc(e,t,n,a,i,!0),o.closePath(),o};function Vc(e,t,n,r,i,a,o,s,c=`trim`,l=Lc){let u=Math.hypot(r-t,i-n)||1,d=-(i-n)/u*a/2,f=(r-t)/u*a/2,p=new Mo;p.moveTo(t-d,n-f),p.lineTo(r-d,i-f),p.lineTo(r+d,i+f),p.lineTo(t+d,n+f),p.closePath(),e.shape(p,o,s,c,l)}function Hc(e,t,n,r,i,a,o){let s=new qn(r,i).toNonIndexed(),c=s.attributes.normal,l=(e.r()-.5)*.11,u=(e.r()-.5)*.11;s.translate(t,n,a);for(let e=0;e<c.count;e++)c.setXYZ(e,l,u,1);o===`clear`?e.add(s,`clear`,`#dfe9ec`):o?e.add(s,`blind`,`#b9ae97`,.12):e.add(s,`pane`,Rc,.16)}function Uc(e,t,n,r,i=2){let a=.115;e.shape(Bc(t,n,r,r+i*a),0,.012,`fired`,`#83705f`);for(let o=0;o<i;o++){let i=r+o*a+.006,s=i+a-.012,c=Math.round(Math.PI*s/.078);for(let r=0;r<c;r++){let a=Math.PI*(r+.08)/c,o=Math.PI*(r+.92)/c,l=new un,u=(e,r)=>[t+Math.cos(r)*e,n+Math.sin(r)*e,.02],d=[u(i,a),u(s,a),u(s,o),u(i,a),u(s,o),u(i,o)].flat();l.setAttribute(`position`,new G(d,3)),l.computeVertexNormals(),e.add(l,`fired`,e.r()<.2?`#6b433a`:`#955b48`,.13)}}}function Wc(e,t,n,r,i,a,o,s={}){let c=i/2,l=r+a-c,u=s.frame||.085;t.push(jc(n,r,i,a)),Uc(e,n,l,c,s.rows),e.shape(zc(n,r,i,a,u,.1),-.21,.11,`trim`,Lc),e.box(n,r-.02,-.09,i-.02,.07,.2,`trim`,Lc);let d=i-2*u,f=(t,r,i,a,o=.05,s=-.185)=>Vc(e,n+t,r,n+i,a,o,s,.055),p=(t,r=.05,i,a)=>e.shape(Bc(n,l,t-r/2,t+r/2,i,a),-.185,.055,`trim`,Lc,16),m=(t,i,a)=>{for(let o=0;o<t;o++)for(let s=0;s<i;s++)Hc(e,n-d/2+d*(o+.5)/t,r+.05+(a-r)*(s+.5)/i,d/t,(a-r)/i,-.195)};if(e.shape(jc(n,r,i,a),-.27,.02,`pane`,`#20282c`),o===`sash`){let t=s.lights||3;m(2,t,l);{let t=new So(c-u,14,0,Math.PI);t.translate(n,l,-.195),e.add(t,`pane`,Rc)}f(-d/2,l+.03,d/2,l+.03,.13,-.19),f(0,r,0,l);for(let e=1;e<t;e++)f(-d/2,r+(l-r)*e/t,d/2,r+(l-r)*e/t,e===1&&t===2?.08:.06);p(c*.4,.045);for(let e of[.25,.5,.75]){let t=Math.cos(e*Math.PI),n=Math.sin(e*Math.PI);f(t*c*.4,l+n*c*.4,t*(c-u),l+n*(c-u),.04)}}else{let e=d/2,t=e*.74,n=e*.13,i=r+a*.17,s=o===`rose`,c=t,u=r+a;m(4,Math.round(a/.75),u);let h=.042;p(c,.06,0,s?Math.PI*2:Math.PI);for(let r of[-1,1])f(r*t,i,r*t,s?l-c*.35:l,h),f(r*n,i,r*n,l+Math.sqrt(e*e-n*n),h);for(let t of s?[-.09,.09]:[-.32,-.12])f(-e,l+t,e,l+t,h);f(-e,i,e,i,.09);let g=i,_=l-(s?c*1.05:.32),v=Math.round((_-g)/.72),y=(_-g)/v;for(let r=0;r<v;r++){let i=g+(r+1)*y,a=g+(r+.5)*y;for(let o of[-1,1])(r<v-1||s)&&f(o*n,i,o*t,i,h),f(o*t,a,o*e,a,h);f(-n,a,n,a,h)}for(let t=1;t<8;t++){if(t===4)continue;let n=t*Math.PI/8,r=Math.cos(n),i=Math.sin(n);f(r*c,l+i*c,r*e,l+i*e,h)}for(let t=1;t<6;t++)f(-e+2*e*t/6,r,-e+2*e*t/6,i,.06)}}function Gc(e,t,n,r){e.box(t,n-.17,-.02,r,.15,.36,`stone`,`#d6cebc`)}function Kc(e,t,n,r,i,a,o,s,c=0){t.push(new Mo([[-1,0],[1,0],[1,1],[-1,1]].map(([e,t])=>new I(n+e*i/2,r+t*a))));let l=c-.17;e.in(0,0,l,0,()=>{e.box(n,r,-.03,i,a,.02,`pane`,`#20282c`);for(let t=0;t<o;t++)for(let c=0;c<s;c++)Hc(e,n-i/2+i*(t+.5)/o,r+a*(c+.5)/s,i/o,a/s,.02);for(let t of[-1,1])e.box(n+t*(i/2-.035),r,.04,.07,a,.09,`trim`,Lc);for(let t of[0,a-.07])e.box(n,r+t,.04,i,.07,.09,`trim`,Lc);for(let t=1;t<o;t++)e.box(n-i/2+i*t/o,r,.045,.045,a,.05,`trim`,Lc);for(let t=1;t<s;t++)e.box(n,r+a*t/s-.02,.045,i,.045,.05,`trim`,Lc)})}function qc(e,t,n,r,i,a,o,s=!0){let c=[],l=Math.PI/i,u=i>12?1:1/Math.cos(l),d=(e,r,i)=>{let a=l+i*2*l;return[t+Math.cos(a)*e*u,r,n-Math.sin(a)*e*u]};for(let e=0;e<r.length-1;e++)for(let t=0;t<i;t++){let n=d(...r[e],t),i=d(...r[e],t+1),a=d(...r[e+1],t+1),o=d(...r[e+1],t);r[e][0]>0&&c.push(...n,...i,...a),r[e+1][0]>0&&c.push(...n,...a,...o)}if(s){let e=r.at(-1);for(let r=0;r<i;r++)c.push(...d(...e,r),...d(...e,r+1),t,e[1],n)}let f=new un;f.setAttribute(`position`,new G(c,3)),f.computeVertexNormals(),e.add(f,a,o,.012)}const Jc=[`#a5402f`,`#e6dcc2`,`#3f6a55`,`#d2a03c`,`#35557a`,`#c9c1ad`,`#8d5a34`,`#b9b48f`,`#f0e9d8`],Yc=(e,t)=>t[e.r()*t.length|0];function Xc(e,t,n,r,i,a=1.15){let o=`#6d6252`;e.box(t,n-.05,-a-.1,r+.5,i+.3,.03,`paint`,`#4d463c`);for(let s of[-1,1])e.box(t+s*(r/2+.12),n-.05,-a/2-.12,.03,i+.3,a,`paint`,o);e.box(t,n+i+.12,-a/2-.12,r+.5,.03,a,`paint`,o),e.box(t,n-.06,-a/2-.1,r+.3,.05,a,`plank`,`#9a8a6c`);let s=i>1.9;e.as(`part`,()=>{if(s){e.box(t,n+i*.56,-.86,r+.1,.025,.24,`plank`,`#8d7c60`,.04);for(let a=0;a<6;a++){let o=t-r/2+r*(a+.5)/6+(e.r()-.5)*.1,s=.22+e.r()*.2;e.box(o,n+i-.12-s,-.34,.16+e.r()*.08,s,.02,`cloth`,Yc(e,[`#b3a98f`,`#8d4a3a`,`#4f6672`,`#d8cfb8`,`#6b7355`]))}e.box(t,n+i-.12,-.34,r,.008,.008,`metal`,`#8d8a80`)}for(let a=0;a<(s?4:3);a++){let o=a===3?n+i*.56+.025:n+a*.24,s=a===3?-.86:-.32-a*.27;a&&a<3&&e.box(t,n,s,r+.1,a*.24,.26,`plank`,`#8d7c60`,.04);for(let n=t-r/2+.07;n<t+r/2-.08;){let t=e.r(),r=Yc(e,Jc);if(t<.34){let t=1+(e.r()*3|0);for(let i=0;i<t;i++)e.cyl(n+.045,o+i*.115,s,.042,.042,.112,`paint`,r,9),e.cyl(n+.045,o+.03+i*.115,s,.0428,.0428,.05,`paint`,`#efe7d2`,9);n+=.1}else if(t<.7){let t=.09+e.r()*.09,i=.15+e.r()*.13;e.box(n+t/2,o,s,t,i,.07,`paint`,r,.05),e.box(n+t/2,o+i*.45,s+.037,t*.74,i*.3,.004,`paint`,Yc(e,Jc)),n+=t+.015}else t<.86?(e.cyl(n+.06,o,s,.052,.052,.15,`blind`,Yc(e,[`#b8863e`,`#7c3a2a`,`#c9b98d`,`#64713f`]),10),e.cyl(n+.06,o+.15,s,.045,.045,.025,`metal`,`#a9a294`,10),n+=.13):(Zc(e,n+.12,o,s,.24,.3,.15,`#d8ccb0`),n+=.27);n+=e.r()*.05}}})}function Zc(e,t,n,r,i,a,o,s=`#cbbfa3`,c=0){let l=new ps(1,16,9),u=l.attributes.position,d=(e,t)=>Math.sign(e)*Math.abs(e)**t,f=e.r()*6;for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getY(e),r=u.getZ(e),s=1+Math.sin(t*7+f)*Math.cos(r*8+f)*.035,c=1-.22*Math.abs(r)**6;u.setXYZ(e,d(t,.42)*i/2*s,d(n,.55)*a/2*s*c-(1-c)*a*.3,d(r,.42)*o/2*s)}l.computeVertexNormals(),c&&l.rotateY(c),l.translate(t,n+a/2,r),e.add(l,`cloth`,s,.06)}function Qc(e,t,n,r,i,a){for(let o=0;o<i;o++){let i=r-o%2;for(let r=0;r<i;r++)Zc(e,t+(r-(i-1)/2)*.47+(e.r()-.5)*.05,o*.152,n+(e.r()-.5)*.06,.47,.19,.76,a||(e.r()>.3?`#b9ab8c`:`#a8987a`),(e.r()-.5)*.14)}}function $c(e,t,n,r,i=.5,a=.32,o=.36,s=0,c=`#b99c6e`){e.in(t,n,r,s,()=>{e.box(0,.01,0,i-.05,a-.05,o-.05,`paint`,`#3a3126`);let t=Math.max(2,Math.round(a/.11)),n=a/t;for(let r=0;r<t;r++)for(let t of[-1,1])e.box(0,r*n+.006,t*o/2,i,n-.016,.013,`wood`,c,.1),e.box(t*i/2,r*n+.006,0,.013,n-.016,o,`wood`,c,.1);for(let t of[-1,1])for(let n of[-1,1])e.box(t*(i/2-.012),0,n*(o/2+.01),.05,a,.014,`wood`,`#a38659`,.06);for(let t=0;t<3;t++)e.box(0,a-.012,(t-1)*o/3,i,.013,o/3-.014,`wood`,c,.1)})}function el(e,t,n,r,i,a={}){let{w:o=.5,h:s=.32,d:c=.36}=a;for(let l=0;l<r;l++)for(let u=0;u<i-+(l===r-1);u++)$c(e,t+l*(o+.04),(a.y||0)+u*(s+.004),n+(e.r()-.5)*.05,o,s,c,(e.r()-.5)*.1)}function tl(e,t,n,r=.22){let i=new hs(.29,.085,9,26);i.rotateX(-r),i.translate(t,.37,n),e.add(i,`rubber`,`#2b2a28`)}function nl(e,t,n,r,i){e.as(`guess`,()=>{e.box(0,r-.06,0,t-.3,.06,n-.3,`plank`,`#8a7350`,.04),e.box(0,i,0,t-.3,.05,n-.3,`paint`,`#cfc8b4`);for(let i of[-1,1])e.box(0,r,i*(n/2-.2),t-.4,.9,.03,`paint`,`#6f7d68`),e.box(i*(t/2-.2),r,0,.03,.33,n-.4,`paint`,`#6f7d68`);e.box(-t/2+.23,r+.95,0,.03,1.15,4.6,`paint`,`#26302b`),e.box(-t/2+.26,r+.9,0,.08,.05,4.7,`plank`,`#7a5f3e`),e.box(-t/2+.24,r+2.1,0,.04,.06,4.7,`plank`,`#7a5f3e`),e.box(-t/2+1.6,r,-1.6,.75,.76,1.4,`plank`,`#7b5b39`,.04),e.cyl(.2,r+.12,0,.34,.3,.95,`metal`,`#33312f`,14),e.cyl(.2,r+1.07,0,.32,.1,.16,`metal`,`#33312f`,14),e.cyl(.2,r+1.2,0,.08,.08,i-r-1.2,`metal`,`#3c3a37`,10);for(let t=0;t<3;t++)e.cyl(.2+Math.cos(t*2.1)*.24,r,Math.sin(t*2.1)*.24,.03,.03,.14,`metal`,`#33312f`,6);for(let n=0;n<5;n++)for(let i of[-2.9,-1.55,1.55,2.9]){let a=-t/2+3.4+n*1.35;e.box(a,r+.7,i,.44,.03,.62,`plank`,`#94703f`,.06),e.box(a+.02,r+.56,i,.34,.13,.56,`plank`,`#7b5b39`,.06),e.box(a+.52,r+.4,i,.32,.03,.56,`plank`,`#94703f`,.06),e.box(a+.7,r+.42,i,.03,.42,.56,`plank`,`#94703f`,.06);for(let t of[-1,1])e.box(a,r,i+t*.24,.05,.58,.03,`metal`,`#2e2d2b`),e.box(a+.55,r,i+t*.24,.05,.42,.03,`metal`,`#2e2d2b`)}})}const rl=(e,t,n)=>new V(e,t,n),il=rl(0,0,1),al=`#f1ecdf`,ol=(e,t,n,r)=>Mc([[e-n/2,t],[e+n/2,t],[e+n/2,t+r],[e-n/2,t+r]]);function sl(e,t,n,r,i,a,o,s){for(let c of[-1,1])e.box(t+c*(r/2+o/2-.005),n-(s?.02:0),.014,o,i+.02,.05,`paint`,a,.02),e.box(t+c*(r/2-.01),n,-.07,.02,i,.15,`paint`,a,.02);e.box(t,n+i,.018,r+2*o+.02,.13,.058,`paint`,a,.02),e.box(t,n+i+.13,.04,r+2*o+.1,.03,.11,`paint`,a,.02),e.box(t,n+i-.02,-.07,r,.02,.15,`paint`,a,.02),s&&e.box(t,n-.065,.03,r+2*o+.06,.055,.2,`paint`,a,.02)}function cl(e,t,n,r,i,a,o,s,c,l){let u=.048,d=.034;e.box(t-r/2+u/2,n,a,u,i,d,`paint`,c,.02),e.box(t+r/2-u/2,n,a,u,i,d,`paint`,c,.02),e.box(t,n,a,r,u*1.25,d,`paint`,c,.02),e.box(t,n+i-u,a,r,u,d,`paint`,c,.02);for(let s=1;s<o;s++)e.box(t-r/2+r*s/o,n,a,.026,i,d*.9,`paint`,c,.02);for(let o=1;o<s;o++)e.box(t,n+i*o/s-.013,a,r,.026,d*.9,`paint`,c,.02);for(let c=0;c<o;c++)for(let u=0;u<s;u++)Hc(e,t-r/2+r*(c+.5)/o,n+i*(u+.5)/s,r/o,i/s,a-.012,l)}function ll(e,t,n,r,i){let a=e.r()>.5?`#d9d1bf`:`#c9c3b4`,o=r*.3;for(let s of[-1,1])for(let c=0;c<7;c++){let l=c/7,u=t+s*(r/2-.055);-.074+c%2*.006;let d=u-s*o*l*.9,f=u-s*o*(l+1/7)*.9,p=n+.06+i*.42*l;for(let[t,r,o]of[[p,n+i/2-.02,-.1],[n+i/2+.05,n+i-.06,-.062]])e.plate([[d,r,o],[f,r,o],[f,t+(t===p?i*.05:0),o],[d,t,o]],.002,`blind`,a,il,.1)}}function ul(e,t,n,r,i,a={}){let{cols:o=2,rows:s=2,trim:c=al,t:l=.11,sill:u=!0,fixed:d=o>2||s>2,sashc:f=`#ece7da`,clear:p=!1,shop:m=!1,blind:h=p?`clear`:!d&&e.r()<.4}=a;sl(e,t,n,r,i,c,l,u),m&&Xc(e,t,n,r,i),d?cl(e,t,n,r,i,-.07,o,s,f,p&&`clear`):(cl(e,t,n+i/2-.02,r-.02,i/2,-.055,o,Math.max(1,s>>1),f,h),cl(e,t,n,r-.02,i/2+.02,-.092,o,Math.max(1,s>>1),f,p&&`clear`),!p&&a.curtain!==!1&&i>1.1&&e.r()<.5&&ll(e,t,n,r,i))}function dl(e,t,n,r,i,a={}){let{trim:o=al,color:s=`#5a4636`,light:c=!0,dbl:l=!1,t:u=.11,steps:d=!0,cols:f=1,rows:p=1,transom:m=0}=a,h=l?2:1,g=i-m,_=r/h;sl(e,t,n,r,i,o,u,!1),m&&(e.box(t,n+g-.04,-.03,r,.08,.1,`paint`,o),cl(e,t,n+g+.03,r-.02,m-.05,-.06,l?4:2,1,o));for(let i=0;i<h;i++){let a=t-r/2+_*(i+.5),o=_-.03,l=Math.min(.12,o*.17),u=g*.5;e.box(a,n+.01,-.1,o,g-.02,.025,`paint`,`#231d18`);let d=(t,n,r,i,a=s,o=.045)=>e.box(t,n,-.08,r,i,o,`paint`,a,.03);for(let e of[-1,1])d(a+e*(o/2-l/2),n+.01,l,g-.02);if(d(a,n+.01,o,.2),d(a,n+u-.06,o,.12),d(a,n+g-.13,o,.12),c){if(f>1)for(let e=1;e<f;e++)d(a-o/2+o*e/f,n+u,.03,g-u);for(let e=1;e<p;e++)d(a,n+u+(g-u-.1)*e/p,o,.03);Hc(e,a,n+(u+g)/2-.03,o-2*l,g-u-.1,-.084)}else{d(a,n+g*.74,o,.1);for(let[e,t]of[[u+.06,g*.74],[g*.84,g-.13]])d(a,n+e,o-2*l,t-e,s,.02)}d(a,n+.21,o-2*l,u-.27,s,.02),d(a,n+.27,o-2*l-.12,u-.39,s,.034),e.ball(a+(o/2-l/2)*(i?-1:1),n+g*.45,-.025,.032,`metal`,`#b7a26a`,1,8)}if(e.box(t,n-.05,.05,r+.1,.05,.32,`wood`,`#8f8674`),d&&n>.08){let i=Math.max(1,Math.round(n/.2));for(let a=0;a<i;a++){let o=n-.05-a*n/i;e.box(t,-1.4,.3+a*.29,r+.55,1.36+o,.29,`board`,`#8d8270`),e.box(t,o-.04,.32+a*.29,r+.62,.045,.33,`wood`,`#a0947f`)}}}function fl(e,t,n,r,i,a={}){let{trim:o=al,color:s=`#4b4a46`,leaves:c=2,base:l=.1,light:u=!1}=a,d=r/c;sl(e,t,n,r,i,o,.12,!1);for(let a=0;a<c;a++){let l=t-r/2+d*(a+.5),f=d-.035,p=Math.round(f/.15);for(let t=0;t<p;t++)e.box(l-f/2+f*(t+.5)/p,n+.03,-.07,f/p-.008,i-.05,.035,`plank`,s,.1);for(let t of[.1,i*.5,i-.26])e.box(l,n+t,-.038000000000000006,f,.14,.03,`plank`,s,.06);let m=[l-f/2+.05,n+.2],h=[l+f/2-.05,n+i*.52],g=.07;if(u||e.plate([[m[0],m[1]+g,-.023000000000000003],[h[0],h[1]+g,-.023000000000000003],[h[0],h[1]-g,-.023000000000000003],[m[0],m[1]-g,-.023000000000000003]],.03,`plank`,s,il),u)for(let t of[-1,1])Hc(e,l+t*f*.23,n+i*.73,f*.34,i*.24,-.030000000000000002),e.box(l+t*f*.23,n+i*.6,-.025,.03,i*.26,.02,`paint`,o);let _=a<c/2?-1:1;for(let t of[.15,i-.2])e.box(l+_*f*.22,n+t,-.015,f*.5,.045,.015,`metal`,`#2e2d2b`)}l>.02&&e.plate([[t-r/2-.15,n,.02],[t+r/2+.15,n,.02],[t+r/2+.25,-.35,1.3+l*2],[t-r/2-.25,-.35,1.3+l*2]],.08,`wood`,`#94896f`)}function pl(e,t,n,r){for(let i of t){let t=ml(i,n);e.as(i.tag,()=>(i.t===`d`?dl:i.t===`g`?fl:ul)(e,t.u,t.y,t.w,t.h,{trim:r,base:n,...i,t:void 0}))}}const ml=(e,t)=>e.t===`d`?{u:e.u,y:Math.max(e.y??t,t+.015),w:e.w||.95,h:e.h||2.05}:e.t===`g`?{u:e.u,y:Math.max(e.y??.1,t+.015),w:e.w,h:e.h-Math.max(0,t-(e.y??.1))}:e;function hl(e,t,n,r={}){let{th:i=.18,mat:a=`clap`,color:o=`#ece7da`,trim:s=al,base:c=0,z:l=0}=r,u=t.isShape?t:Mc(t);for(let e of n){let t=ml(e,c);u.holes.push(ol(t.u,t.y,t.w,t.h))}e.in(0,0,l,0,()=>{e.shape(u,-i,i,a,o);for(let t of n)if(!t.clear){let n=ml(t,c);e.box(n.u,n.y-.05,-i-.02,n.w+.1,n.h+.1,.03,`paint`,`#1d1f20`)}pl(e,n,c,s)})}const gl={S:[0,0,1,0],N:[0,0,-1,Math.PI],E:[1,0,0,Math.PI/2],W:[-1,0,0,-Math.PI/2]};function _l(e,t,n,r,i){let[a,,o,s]=gl[t];e.in(a*n/2,0,o*r/2,s,()=>i(t===`S`||t===`N`?n:r))}const vl=(e,t,n,r,i,a)=>Array.from({length:e},(o,s)=>({u:(s-(e-1)/2)*t/e,y:n,w:r,h:i,...a}));function yl(e,t,n,r,i,a,o=`#e2cfc8`){e.box(t,n,r,i,a-.2,i,`chbrick`,o),e.box(t,n+a-.34,r,i+.07,.07,i+.07,`chbrick`,o),e.box(t,n+a-.2,r,i+.13,.14,i+.13,`chbrick`,o),e.box(t,n+a-.06,r,i+.07,.07,i+.07,`stone`,`#b9b2a4`),e.box(t,n+a-.01,r,i*.5,.03,i*.5,`paint`,`#171615`)}function bl(e,t){let{w:n,d:r,h:i,roof:a=`gable`,ridge:o=`x`,rise:s=2.5,over:c=.4,wall:l=`#ece7da`,wmat:u=`clap`,rc:d=`#4b4a4c`,rmat:f=`shingle`,trim:p=al,seen:m={},base:h=.35,bc:g=`#a7a298`,roofTag:_=`doc`,corner:v=!0}=t,y=t.sides||{},b=t.open||{},x=t.skip||``,S=v&&u===`clap`;for(let c of`NESW`){if(x.includes(c))continue;let d=m[c]||`guess`,f=c===`N`||c===`S`;e.as(d,()=>_l(e,c,n,r,n=>{let r=n/2,d=a===`gable`&&o===`x`!==f,m=[[-r,h],[r,h],[r,i]],_=i;if(d&&m.push([0,i+s]),a===`barrel`&&o===`x`!==f)for(let e=1;e<24;e++){let t=Math.PI*e/24;m.push([r*Math.cos(t),i+s*Math.sin(t)])}if(a===`shed`){let e=t.high||`N`,n=i+s;if(c===e)m[2]=[r,n],m.push([-r,n]),_=n;else if(c===Sl(e))m.push([-r,i]);else{let t=Cl(c)===e;m[2]=[r,t?n:i],m.push([-r,t?i:n]),_=0}}else m.push([-r,i]);let v=y[c]&&y[c].mat||u,x=y[c]&&y[c].wall||l;if(hl(e,m,b[c]||[],{mat:v,color:x,trim:p,base:h}),h>.05&&h<2&&e.box(0,-3,-.12,n+.06,h+3,.3,`cement`,g),S){for(let t of[-1,1])e.box(t*(r-.05),h,.012,.13,i-h,.05,`paint`,p,.02);if(e.box(0,h-.03,.035,n+.08,.1,.07,`paint`,p,.02),e.box(0,h+.07,.045,n+.1,.025,.1,`paint`,p,.02),_&&!d&&h>=.3&&e.box(0,_-.2,.012,n,.18,.045,`paint`,p,.02),d)for(let t of[-1,1]){let n=.2;e.plate([[t*r,i,.036],[0,i+s,.036],[0,i+s-n*1.25,.036],[t*r,i-n,.036]],.035,`paint`,p,il,.02)}}}))}e.as(_,()=>{let l=n/2,m=r/2,h=c,g=.13,_=u===`board`||t.tails,v=(t,n,r,i,a,o,s)=>{let c=e=>s?[e[2],e[1],e[0]]:e;if(_){let l=Math.max(2,Math.round((n-t)/.62));for(let d=0;d<=l;d++){let f=t+.08+(n-t-.16)*d/l;e.plate([[f,r-.05,a*(i-.03)],[f,r-.05+o*(h+.1),a*(i-h-.1)],[f,r-.17+o*(h+.1),a*(i-h-.1)],[f,r-.15,a*(i-.03)]].map(c),.05,`plank`,u===`board`?`#7d7362`:p,s?rl(0,0,1):rl(1,0,0))}}else{let o=[(t+n)/2,r-.2,a*(i-h/2)],l=[(t+n)/2,r-.19,a*(i-.01)],[u,d,f]=c(o),[m,g,_]=c(l);s?e.box(u,d,f,h,.025,n-t,`paint`,p,.02):e.box(u,d,f,n-t,.025,h,`paint`,p,.02),s?e.box(m,g,_,.035,.17,n-t,`paint`,p,.02):e.box(m,g,_,n-t,.17,.035,`paint`,p,.02)}},y=new W(d).multiplyScalar(.88);if(a===`gable`){let n=o===`x`?m:l,r=o===`x`?l:m,a=r+h,c=t.cut?r-.05:a,u=s/n,b=i-u*h,x=i+s+.1,S=e=>o===`x`?e:e.map(([e,t,n])=>[n,t,e]);for(let i of[-1,1]){e.plate(S([[-a,x,0],[c,x,0],[c,b+.1,i*(n+h)],[-a,b+.1,i*(n+h)]]),g,f,d,void 0,.03),v(-a+.03,c-.03,b+.1,n+h,i,u,o!==`x`),e.plate(S([[-a-.03,x+.035,0],[c+(t.cut?0:.03),x+.035,0],[c+(t.cut?0:.03),x+.035-.16*u,i*.16],[-a-.03,x+.035-.16*u,i*.16]]),.03,`plank`,y,void 0,.03);for(let s of t.cut?[-1]:[-1,1]){let t=(a+.008)*s;if(e.plate(S([[t,x-.03,0],[t,b+.07,i*(n+h)],[t,b-.13,i*(n+h)],[t,x-.25,0]]),.05,`paint`,p,o===`x`?rl(s,0,0):rl(0,0,s),.02),!_){let a=r*s;e.plate(S([[a,x-.17,0],[t,x-.17,0],[t,b-.07,i*(n+h)],[a,b-.07,i*(n+h)]]),.02,`paint`,p,rl(0,-1,0),.02)}}}}else if(a===`hip`){let n=l+h,r=m+h,a=i+s,o=Math.abs(n-r),c=i-.02,u=t.deck||0,p=(n>r?o:0)+u,_=(r>n?o:0)+u;for(let t of[-1,1])e.plate([[-p,a,t*_],[p,a,t*_],[n,c,t*r],[-n,c,t*r]].filter(xl),g,f,d,rl(0,1,.3*t),.03),e.plate([[t*p,a,-_],[t*p,a,_],[t*n,c,r],[t*n,c,-r]].filter(xl),g,f,d,rl(.3*t,1,0),.03),v(-n,n,c,r,t,0,!1),v(-r,r,c,n,t,0,!0);let b=(t,n)=>{let r=rl(n[2]-t[2],0,t[0]-n[0]).normalize().multiplyScalar(.13),i=.05;for(let a of[-1,1])e.plate([[t[0],t[1]+.04,t[2]],[n[0],n[1]+.04,n[2]],[n[0]+r.x*a,n[1]+.04-i,n[2]+r.z*a],[t[0]+r.x*a,t[1]+.04-i,t[2]+r.z*a]],.025,`plank`,y,void 0,.03)};for(let e of[-1,1])for(let t of[-1,1])b([e*p,a,t*_],[e*n,c,t*r]);u?e.box(0,a-.1,0,p*2+.1,.13,_*2+.1,`metal`,`#77787a`):o>.1&&b([-p,a,-_],[p,a,_])}else if(a===`flat`){e.box(0,i-.16,0,n-.1,.1,r-.1,`plank`,d);for(let t of[-1,1])e.box(0,i-.02,t*(m-.09),n+.1,.09,.28,`paint`,p,.02),e.box(t*(l-.09),i-.02,0,.28,.09,r+.1,`paint`,p,.02)}else if(a===`shed`){let a=t.high||`N`,o=i+s,c={N:[[-1,-1],[1,-1],[1,1],[-1,1]],S:[[1,1],[-1,1],[-1,-1],[1,-1]],E:[[1,-1],[1,1],[-1,1],[-1,-1]],W:[[-1,1],[-1,-1],[1,-1],[1,1]]}[a],_=a===`E`||a===`W`,v=s/(_?n:r),y=h*.6,b=[o,o,i,i],x=c.map(([e,n],r)=>[e*(l+(t.cut&&e>0?-.05:y)),b[r]+.12+(r<2?v*y:-v*y),n*(m+y)]);e.plate(x,g,f,d,void 0,.03);let S=Sl(a),C=S===`E`||S===`S`?1:-1,w=_?m:l,T=(_?l:m)+y;if(!(t.cut&&S===`E`)){let t=Math.max(2,Math.round(2*w/.62));for(let n=0;n<=t;n++){let r=-w+2*w*n/t,a=i+.12-v*y,o=[[r,a-.06,C*(T-.03)],[r,a-.06+v*(y+.1),C*(T-y-.1)],[r,a-.18+v*(y+.1),C*(T-y-.1)],[r,a-.16,C*(T-.03)]];e.plate(_?o.map(([e,t,n])=>[n,t,e]):o,.05,`plank`,u===`board`?`#7d7362`:p,_?rl(0,0,1):rl(1,0,0))}}}else if(a===`barrel`){let t=o===`x`?m:l,n=(o===`x`?l:m)+.15;for(let r=0;r<24;r++){let a=e=>[(t+.15)*Math.cos(e),i+(s+.12)*Math.sin(e)],c=a(Math.PI*r/24),l=a(Math.PI*(r+1)/24),u=[[-n,c[1],c[0]],[n,c[1],c[0]],[n,l[1],l[0]],[-n,l[1],l[0]]];e.plate(o===`x`?u:u.map(([e,t,n])=>[n,t,e]),.08,f,d,rl(0,1,0),.015)}}});for(let n of t.chim||[])e.as(n.tag||`doc`,()=>yl(e,n.x,n.y,n.z,n.s||.6,n.h+.14,n.c))}const xl=(e,t,n)=>!n.slice(0,t).some(t=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])<.02),Sl=e=>({N:`S`,S:`N`,E:`W`,W:`E`})[e],Cl=e=>({S:`E`,E:`N`,N:`W`,W:`S`})[e];function wl(e,t,n,r,i,a=al,o=.15){e.box(t,r,n,o,i-r,o,`paint`,a,.02),e.box(t,r,n,o+.07,.16,o+.07,`paint`,a,.02),e.box(t,i-.2,n,o+.05,.05,o+.05,`paint`,a,.02),e.box(t,i-.1,n,o+.1,.1,o+.1,`paint`,a,.02)}function Tl(e,t,n,r,i,a,o=!1){let s=o?i-r:n-t,c=Math.max(2,Math.round(s/.145));for(let l=0;l<c;l++){let u=(l+.5)/c;o?e.box((t+n)/2,a-.05,r+s*u,n-t,.05,s/c-.012,`plank`,`#9b907b`,.09):e.box(t+s*u,a-.05,(r+i)/2,s/c-.012,.05,i-r,`plank`,`#9b907b`,.09)}e.box((t+n)/2,a-.24,(r+i)/2,n-t-.05,.19,i-r-.05,`board`,`#7f7564`)}function El(e,t,n,r,i,a,o=.82){e.box((t+n)/2,i+o-.05,r,n-t,.055,.1,`paint`,a,.02),e.box((t+n)/2,i+.1,r,n-t,.05,.06,`paint`,a,.02);let s=Math.max(2,Math.round((n-t)/.14));for(let c=1;c<s;c++)e.box(t+(n-t)*c/s,i+.14,r,.035,o-.18,.035,`paint`,a,.02)}function Dl(e,t,n,r,i,a={}){let{posts:o=5,floor:s=.5,rc:c=`#4b4a4c`,trim:l=al,rail:u=al,drop:d=.7,gap:f=null,rmat:p=`shingle`,solid:m=!1,wall:h=`#ece7da`}=a,g=n-t,_=(t+n)/2,v=r-.14;Tl(e,t,n,0,r,s),e.box(_,-1,r-.08,g,s+.8,.05,`board`,`#8d8371`);for(let n=0;n<o;n++)wl(e,t+.12+(g-.24)*n/(o-1),v,s,i,l);e.box(_,i-.02,v,g+.06,.22,.17,`paint`,l,.02);for(let a of[t+.09,n-.09])e.box(a,i-.02,r/2,.17,.22,r-.1,`paint`,l,.02);e.box(_,i+.19,r/2,g,.02,r,`paint`,l,.02),e.plate([[t-.3,i+d+.2,-.02],[n+.3,i+d+.2,-.02],[n+.3,i+.16,r+.35],[t-.3,i+.16,r+.35]],.1,p,c,void 0,.02),e.box(_,i+.02,r+.34,g+.6,.14,.035,`paint`,l,.02);for(let a of[t,n])e.plate([[a,i+d+.1,0],[a,i+.15,r],[a,i+.1,0]],.06,`clap`,h,rl(a===t?-1:1,0,0));let y=(t,n)=>{m?(e.box((t+n)/2,s,v,n-t,.8,.1,`clap`,h),e.box((t+n)/2,s+.8,v,n-t,.05,.17,`paint`,l,.02)):El(e,t,n,v,s,u)},b=t=>{m?(e.box(t,s,r/2,.1,.8,r-.3,`clap`,h),e.box(t,s+.8,r/2,.17,.05,r-.3,`paint`,l,.02)):e.in(t,0,r/2,Math.PI/2,()=>El(e,-r/2+.05,r/2-.22,0,s,u))};b(t+.1),b(n-.1),f?(y(t+.1,f[0]),y(f[1],n-.1),Ol(e,(f[0]+f[1])/2,f[1]-f[0],r,s)):y(t+.1,n-.1)}function Ol(e,t,n,r,i){let a=Math.max(1,Math.round(i/.19));for(let o=1;o<=a;o++){let s=i-o*i/(a+1);e.box(t,s-.045,r+o*.28-.13,n,.045,.32,`wood`,`#a0947f`),e.box(t,-1,r+o*.28-.17,n-.06,.95+s,.26,`board`,`#867b68`)}}function kl(e,t=`#a8433a`,n={}){e.box(0,0,0,.75,.12,.6,`cement`,`#b5ae9e`),e.box(0,.12,0,.46,.08,.42,`metal`,`#3a3a38`),e.box(0,.2,0,.38,1.05,.34,`paint`,t),e.box(0,1.25,0,.46,.06,.42,`paint`,t),e.box(0,.45,.175,.24,.4,.02,`paint`,`#efeade`),e.cyl(0,1.31,0,.1,.1,.28,`paint`,t,12),e.cyl(0,1.59,0,.2,.2,.06,`metal`,`#57564f`,16),e.cyl(0,1.65,0,.16,.16,.78,`pane`,`#8fa3a6`,16),e.cyl(0,1.66,0,.162,.162,.4,`paint`,`#b4633f`,16);for(let t=0;t<4;t++){let n=t*Math.PI/2+.78;e.cyl(Math.cos(n)*.185,1.65,Math.sin(n)*.185,.012,.012,.78,`metal`,`#77756c`,5)}e.cyl(0,2.43,0,.21,.14,.1,`paint`,t,16),e.cyl(0,2.53,0,.06,.06,.06,`metal`,`#57564f`,8),e.ball(0,2.78,0,.2,`paint`,`#f3efe4`,1,16);let r=new ao([rl(.12,1.42,.05),rl(.34,1.2,.1),rl(.36,.55,.12),rl(.27,.35,.1),rl(.24,.75,.08)]);e.add(new _s(r,18,.022,6),`paint`,`#2a2927`)}function Al(e,t,n,r=`#6c665c`){qc(e,t,n,[[.28,0],[.285,.28],[.305,.3],[.285,.32],[.285,.58],[.305,.6],[.285,.62],[.28,.88],[.265,.88],[.265,.85]],18,`metal`,r)}const jl=(e,t,n)=>new V(e,t,n),Ml=`#c9c8c2`,Nl=`#141414`,Pl=[[-37,43.2,.05,`box`,`#1d2023`,`part`],[64,91,.6,`pickup`,`#25382f`,`part`],[-54,118,1.5,`pickup`,`#4a201b`,`part`,1],[-143,42,0,`round`,`#23303c`,`part`],[86,60,2,`box`,`#3a3a30`,`guess`],[-58.8,-4.4,1.57,`round`,`#1c2b3a`,`guess`]];function Fl(e){let t=e.length,n=[],r=[];for(let r=0;r<t-1;r++)n[r]=(e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]);for(let e=0;e<t;e++)r[e]=e===0?n[0]:e===t-1?n[t-2]:n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]);return n=>{if(n<=e[0][0])return e[0][1];if(n>=e[t-1][0])return e[t-1][1];let i=0;for(;n>e[i+1][0];)i++;let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a,s=o*o,c=s*o;return e[i][1]*(2*c-3*s+1)+a*r[i]*(c-2*s+o)+e[i+1][1]*(3*s-2*c)+a*r[i+1]*(c-s)}}const Il={round:{y0:.36,skin:[[-2.2,.74,.34,2.4],[-2.12,.9,.5,2.5],[-1.9,1.06,.62,2.6],[-1.55,1.24,.7,2.7],[-1.1,1.48,.75,2.8],[-.55,1.63,.78,3],[0,1.66,.78,3.1],[.42,1.6,.76,3.1],[.62,1.44,.74,3],[.9,1.13,.68,2.8],[1.3,1.08,.56,2.5],[1.75,1.03,.46,2.3],[2.02,.97,.34,2.2],[2.16,.9,.22,2.1]],side:[[[-.18,1.1],[.44,1.08],[.36,1.4],[-.18,1.43]],[[-1.02,1.12],[-.26,1.1],[-.26,1.43],[-.9,1.39]]],front:[[[.05,1.17],[.56,1.15],[.47,1.42],[.05,1.46]],[[-.56,1.15],[-.05,1.17],[-.05,1.46],[-.47,1.42]]],back:[[[.06,1.24],[.4,1.24],[.32,1.42],[.06,1.43]],[[-.4,1.24],[-.06,1.24],[-.06,1.43],[-.32,1.42]]],seams:[.6,-.22,-1.06],seamTop:1.06,handles:[-.1,-.9],wheel:{x:[1.38,-1.36],z:.68,r:.35,w:.17},board:[-.78,.52,.84],fender:{a:.34,b:.9,crown:.09,lip:.15},track:1,ff:[[2.13,.38],[2.15,.58],[2,.77],[1.7,.87],[1.35,.86],[1,.74],[.74,.53],[.5,.35]],rf:[[-.76,.35],[-.86,.56],[-1.06,.75],[-1.36,.82],[-1.72,.75],[-2.04,.56],[-2.24,.36]],lamp:[1.98,.82,.64],grille:[.46,.93,.17,9],bumper:[2.3,-2.36,.84,.45]},box:{y0:.5,skin:[[-1.72,1.52,.6,5],[-1.66,1.72,.65,5],[-1.45,1.8,.67,5.5],[-.6,1.83,.69,6],[.3,1.81,.68,6],[.5,1.77,.67,6],[.56,1.7,.66,6],[.62,1.24,.62,5],[.76,1.2,.5,4],[1.2,1.18,.42,3.6],[1.66,1.16,.34,3.4]],side:[[[-.2,1.2],[.4,1.2],[.4,1.6],[-.2,1.61]],[[-.86,1.2],[-.3,1.2],[-.3,1.61],[-.86,1.6]],[[-1.42,1.2],[-.96,1.2],[-.96,1.6],[-1.38,1.57]]],front:[[[-.52,1.26],[.52,1.26],[.52,1.62],[-.52,1.62]]],back:[[[-.32,1.28],[.32,1.28],[.32,1.52],[-.32,1.52]]],seams:[.5,-.25,-.91],seamTop:1.16,handles:[-.14,-.8],wheel:{x:[1.42,-1.3],z:.68,r:.37,w:.12,spokes:14},board:[-.72,.62,.82],fender:{a:.54,b:.84,crown:.045,lip:.05},visor:1,ff:[[1.92,.55],[1.8,.74],[1.6,.84],[1.36,.84],[1.1,.7],[.86,.5],[.6,.34]],rf:[[-.72,.34],[-.84,.56],[-1.02,.74],[-1.26,.81],[-1.52,.75],[-1.72,.58],[-1.8,.44]],lamp:[1.7,.98,.42],pod:1,grille:[.6,1.12,.27,15],shell:1,louvres:1,bumper:[2.02,-2,.74,.48]}};Il.pickup={...Il.box,skin:[[-.62,1.66,.64,5],[-.56,1.76,.67,5.5],[-.3,1.81,.69,6],...Il.box.skin.slice(4)],side:[[[-.2,1.2],[.4,1.2],[.4,1.6],[-.2,1.61]]],back:[[[-.36,1.26],[.36,1.26],[.36,1.54],[-.36,1.54]]],seams:[.5,-.28],handles:[-.17],bumper:[2.02,null,.74,.48],bed:[-2.12,-.68]};function Ll(e,t,n,r){let i=Il[t],a=Fl(i.skin.map(e=>[e[0],e[1]])),o=Fl(i.skin.map(e=>[e[0],e[2]])),s=Fl(i.skin.map(e=>[e[0],e[3]])),c=i.y0,l=i.skin[0][0],u=i.skin.at(-1)[0],d=`enamel`,f=new W(n),p=t===`round`?f:new W(`#17181a`),m=(e,t)=>(t-c)/(a(e)-c),h=(t,n,r,i,a)=>{let o=new un;if(o.setAttribute(`position`,new G(t,3)),o.setIndex(n),o.computeVertexNormals(),a){let e=o.attributes.normal,t=0;for(let n=0;n<e.count;n++)t+=e.getX(n)*a[0]+e.getY(n)*a[1]+e.getZ(n)*a[2];if(t<0){for(let e=0;e<n.length;e+=3)[n[e],n[e+1]]=[n[e+1],n[e]];o.setIndex(n),o.computeVertexNormals()}}e.add(o,r,i,0)},g=(e,t,n)=>{let r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=t;o++)if(r.push(...n(a/e,o/t)),a<e&&o<t){let e=a*(t+1)+o,n=e+t+1;i.push(e,n,e+1,n,n+1,e+1)}return[r,i]};{let t=[...Array(55)].map((e,t)=>l+(u-l)*t/54);for(let e of i.skin.slice(1,-1))t[Math.round((e[0]-l)/(u-l)*54)]=e[0];let n=(e,t)=>{let n=t*Math.PI,r=2/s(e),i=Math.cos(n);return[e,c+(a(e)-c)*Math.max(0,Math.sin(n))**+r,o(e)*Math.sign(i)*Math.abs(i)**+r]},[r,p]=g(54,28,(e,r)=>n(t[Math.round(e*54)],r));h(r,p,d,f,null);for(let[e,t]of[[l,-1],[u,1]]){let r=[e,c,0],i=[];for(let t=0;t<=28;t++)r.push(...n(e,t/28));for(let e=1;e<=28;e++)i.push(0,e,e+1);h(r,i,d,f,[t,0,0])}e.box((l+u)/2,c-.1,0,u-l-.1,.12,.95,`rubber`,Nl,0)}let _=(e,t)=>{let n=Math.min(1,Math.max(0,m(e,t)));return o(e)*Math.max(0,1-n**+s(e))**(1/s(e))},v=(e,t,n)=>{let r=m(e,t);return r<=1&&Math.max(0,r)**+s(e)+Math.min(9,Math.abs(n)/o(e))**+s(e)<=1},y=(e,t,n)=>{let r=n>0?u:l,i=-n*.02,a=r;for(let n=0;n<260&&!v(a,t,e);n++)a+=i;if(a===r)return a;let o=a-i,s=a;for(let n=0;n<12;n++){let n=(o+s)/2;v(n,t,e)?s=n:o=n}return s},b=(e,t,n,r,i,{grow:a=0,round:o=0,a:s=10,b:c=6}={})=>{let l=(e[0][0]+e[1][0]+e[2][0]+e[3][0])/4,u=(e[0][1]+e[1][1]+e[2][1]+e[3][1])/4,d=e.map(([e,t])=>[e+Math.sign(e-l)*a,t+Math.sign(t-u)*a]),f=t===`l`||t===`r`,p=t===`l`||t===`front`?1:-1,[m,v]=g(s,c,(e,t)=>{let r=e*2-1,i=t*2-1,a=r*Math.sqrt(1-o*i*i/2),s=i*Math.sqrt(1-o*r*r/2);r=(a+1)/2,i=(s+1)/2;let c=(1-i)*((1-r)*d[0][0]+r*d[1][0])+i*((1-r)*d[3][0]+r*d[2][0]),l=(1-i)*((1-r)*d[0][1]+r*d[1][1])+i*((1-r)*d[3][1]+r*d[2][1]);return f?[c,l+n*.25,p*(_(c,l)+n)]:[y(c,l,p)+p*n,l+n*.3,c]});h(m,v,r,i,f?[0,0,p]:[p,0,0])},x=(e,t,n,r,i,a,o,s,c)=>{let l=Math.abs(r-t)>Math.abs(n-e),u=i/2;b(l?[[e-u,t],[e+u,t],[n+u,r],[n-u,r]]:[[e,t-u],[n,r-u],[n,r+u],[e,t+u]],a,o,s,c,{a:l?1:16,b:l?7:1})},S=t===`round`?.32:.1,C=t===`round`?Ml:Nl,w=(e,n)=>{b(e,n,.006,t===`round`?`chrome`:`rubber`,C,{grow:.018,round:S}),b(e,n,.013,`pane`,`#46525a`,{round:S})};for(let e of[`l`,`r`]){i.side.forEach(t=>w(t,e));for(let t of i.seams)x(t,c+.06,t,i.seamTop,.009,e,.004,`rubber`,Nl);if(x(i.seams.at(-1),c+.07,i.seams[0],c+.07,.009,e,.004,`rubber`,Nl),x(i.skin[2][0]+.05,i.seamTop+.02,i.skin.at(-2)[0],i.seamTop-(t===`round`?.1:.02),t===`round`?.022:.03,e,.007,t===`round`?`chrome`:d,t===`round`?Ml:f),x(i.seams[0]+.08,c+.1,i.seams[0]+.08,t===`round`?1:1.14,.008,e,.004,`rubber`,Nl),i.louvres)for(let t=0;t<12;t++)x(.92+t*.05,.78,.92+t*.05,1,.014,e,.005,`rubber`,Nl);else for(let t=0;t<4;t++)x(1,.82+t*.045,1.62,.82+t*.04,.012,e,.006,`chrome`,Ml)}i.front.forEach(e=>w(e,`front`)),i.back.forEach(e=>w(e,`back`));{let[e,t,n,r]=i.grille;i.shell&&b([[-n-.04,e-.04],[n+.04,e-.04],[n+.04,t+.025],[-n-.04,t+.025]],`front`,.004,`chrome`,Ml,{round:.25}),b([[-n,e],[n,e],[n*(i.shell?1:1.25),t],[-n*(i.shell?1:1.25),t]],`front`,.008,`rubber`,Nl,{round:.3});for(let a=0;a<r;a++){let o=-n+n*2*(a+.5)/r,s=Math.abs(o)/n;x(o*.92,e+.02+s*s*.04,o*.98,t-.02-s*s*.05,i.shell?.012:.017,`front`,.014,`chrome`,Ml)}}i.shell?e.cyl(u-.03,a(u)-.005,0,.035,.03,.05,`chrome`,Ml,12,0):x(0,.95,0,1,.03,`front`,.012,`chrome`,Ml),i.visor&&e.plate([[.52,1.76,-.62],[.52,1.76,.62],[.67,1.715,.58],[.67,1.715,-.58]],.015,`rubber`,`#1b1c1d`,void 0,0);let T=i.fender,E=(e,t)=>{let n=new ao(e.map(([e,t])=>jl(e,t,0))),r=T.b-T.a,i=[[T.a,-.03],[T.a+r*.22,T.crown*.55],[T.a+r*.5,T.crown],[T.a+r*.76,T.crown*.72],[T.b-.025,T.crown*.1],[T.b,-.04],[T.b+.004,-T.lip*.55],[T.b-.004,-T.lip]],a=e=>1-(T.crown>.06?.14*Math.abs(e*2-1)**4:0);for(let[r,o,s]of[[0,d,p],[-.012,`rubber`,Nl]]){let[c,l]=g(24,i.length-1,(o,s)=>{let[c,l]=i[Math.round(s*(i.length-1))],u=n.getPoint(o),d=n.getTangent(o),f=a(o),p=l<0?1-.85*Math.abs(o*2-1)**5:1,m=l*f*p+r,h=-d.y,g=d.x;return(g<0||Math.abs(g)<.02&&h*(u.x-e[3][0])<0)&&(h=-h,g=-g),[u.x+h*m,u.y+g*m,t*(T.a+(c-T.a)*f+(r?-.006:0))]});if(h(c,l,o,s,r?null:[0,.3,t]),r){let e=[];for(let t=0;t<l.length;t+=3)e.push(l[t+1],l[t],l[t+2]);h(c,l,o,s,[0,-.3,-t])}}};for(let t of[-1,1]){E(i.ff,t),E(i.rf,t);let[n,r,a]=i.board;e.box((n+r)/2,.28,t*(T.a+a)/2,r-n+.06,.045,a-T.a,d,p,0),e.box((n+r)/2,.325,t*(T.a+a)/2,r-n,.008,a-T.a-.05,`rubber`,`#2a2a29`,0);for(let i=0;i<6;i++)e.box((n+r)/2,.333,t*(T.a+.06+(a-T.a-.12)*i/5),r-n-.04,.006,.012,`rubber`,`#39393a`,0)}let D=(t,n,r,i,a,o,s,c=22)=>{let l=new bo(t.map(([e,t])=>new I(e,t)),c);l.rotateX(a*Math.PI/2),l.translate(n,r,i),e.add(l,o,s,0)},O=i.wheel,k=O.r,A=O.w/2;for(let t of O.x)for(let n of[-1,1]){let r=n*O.z,i=k*(O.spokes?.72:.62);if(D([[i,-A*.8],[k*.86,-A],[k*.97,-A*.8],[k,-A*.35],[k,A*.35],[k*.97,A*.8],[k*.86,A],[i,A*.8]],t,k,r,n,`rubber`,`#1f1f1f`),O.spokes){D([[i+.008,A*.3],[i+.01,A*.85],[i-.02,A*.8],[i-.025,A*.3],[i-.02,-A*.5]],t,k,r,n,d,`#6f6c5c`);for(let a=0;a<O.spokes;a++){let o=a/O.spokes*Math.PI*2,s=i-.05,c=new Co(.009,.012,s,4);c.translate(0,s/2+.04,0),c.rotateZ(o),c.translate(t,k,r+n*.012),e.add(c,d,`#6f6c5c`,0)}D([[.075,-.03],[.075,.035],[.055,.065],[0,.075]],t,k,r,n,`chrome`,Ml,18),D([[i-.02,-A*.6],[0,-A*.6]],t,k,r-n*.01,n,`rubber`,Nl)}else D([[i+.006,A*.82],[i-.02,A*.86],[i-.045,A*.55],[i*.6,A*.5],[i*.52,A*.78]],t,k,r,n,d,f),D([[i*.56,A*.74],[i*.5,A*.98],[i*.28,A*1.14],[0,A*1.18]],t,k,r,n,`chrome`,Ml),D([[i+.012,A*.8],[i+.002,A*.93],[i-.012,A*.88]],t,k,r,n,`chrome`,Ml)}for(let t of O.x){let n=new Co(.04,.04,O.z*2,8);n.rotateX(Math.PI/2),n.translate(t,k,0),e.add(n,`rubber`,Nl,0)}let j=(t,n,r,i,a,o,s,c)=>{let l=new ps(1,16,10);l.scale(i,a,o),l.translate(t,n,r),e.add(l,s,c,0)};for(let n of[-1,1]){let[r,a,o]=i.lamp;i.pod?(j(r-.05,a,n*o,.13,.115,.115,`chrome`,Ml),Rl(e,r+.03,a,n*o,.118),j(r+.035,a,n*o,.03,.1,.1,`lamp`,`#e9e4d2`),e.cyl(r-.04,.78,n*o,.018,.018,a-.86,`rubber`,Nl,8,0)):(j(r-.05,a,n*o,.2,.125,.125,d,p),Rl(e,r+.115,a,n*o,.115),j(r+.125,a,n*o,.05,.108,.108,`lamp`,`#e9e4d2`)),j(i.bed?i.bed[0]-.02:t===`round`?-2.03:-1.7,i.bed?.82:t===`round`?.66:.72,n*(i.bed?.6:.7),.05,.05,.045,`enamel`,`#7c1712`)}if(t===`round`&&(j(1.93,.5,0,.24,.2,.56,d,f),j(-1.98,.54,0,.29,.27,.6,d,f)),i.pod){let t=new Co(.014,.014,i.lamp[2]*2,6);t.rotateX(Math.PI/2),t.translate(i.lamp[0]-.05,i.lamp[1]-.12,0),e.add(t,`chrome`,Ml,0)}{let[n,r,a,o]=i.bumper;for(let[i,s]of[[n,1],[r,-1]]){if(i===null)continue;let n=new _s(new ao([[-a,-.16],[-a*.8,-.03],[0,.02],[a*.8,-.03],[a,-.16]].map(([e,t])=>jl(i+s*t,0,e))),24,.026,8);if(n.scale(1,t===`round`?2.4:1.2,1),n.translate(0,o,0),t===`round`){e.add(n,`chrome`,Ml,0);for(let e of[-1,1])j(i+s*.03,o+.01,e*.3,.04,.1,.035,`chrome`,Ml)}else{let t=n.clone();n.translate(0,.045,0),t.translate(0,-.045,0),e.add(n,`chrome`,Ml,0),e.add(t,`chrome`,Ml,0)}for(let t of[-1,1])e.box(i-s*.15,o-.025,t*.36,.34,.05,.04,`rubber`,Nl,0)}}for(let t of i.handles)for(let n of[-1,1]){let r=i.seamTop-.07,a=n*(_(t,r)+.035);e.box(t,r,a,.13,.02,.018,`chrome`,Ml,0),e.box(t+.05,r,a-n*.018,.02,.02,.04,`chrome`,Ml,0)}if(e.box(i.bumper[0]+.035,i.bumper[3]-.19,0,.012,.13,.3,`paint`,`#d8cfae`,0),i.bed){let[t,n]=i.bed,a=(t+n)/2,o=n-t,s=.66;e.box(a,.56,0,o,.1,.8,`rubber`,Nl,0);for(let t=0;t<8;t++)e.box(a,.66,-.66+s*2*(t+.5)/8,o,.03,s*2/8-.012,`plank`,`#7d6f5a`,.14);for(let n of[-1,1]){e.box(a,.62,n*s,o,.42,.03,d,f,0),e.box(a,1.03,n*.68,o+.02,.035,.08,d,f,0);for(let r of[.04,.33,.66,.96])e.box(t+o*r,.62,n*.685,.05,.42,.03,d,f,0)}e.box(n,.62,0,.03,.42,s*2,d,f,0),e.box(t,.64,0,.035,.4,s*2-.06,d,f,0),e.box(t-.02,.74,0,.02,.2,s*2-.3,d,f,0),e.box(t-.035,.5,-.36,.012,.13,.3,`paint`,`#d8cfae`,0),r&&e.as(`guess`,()=>e.in(0,.6900000000000001,0,0,()=>{Al(e,-1.05,-.28,`#6a2f26`),Al(e,-1.02,.32,`#5d5850`),Al(e,-1.7,.05,`#6c665c`)}))}}function Rl(e,t,n,r,i){let a=new hs(i,.014,6,22);a.rotateY(Math.PI/2),a.translate(t,n,r),e.add(a,`chrome`,Ml,0)}const zl=`#ece2e0`,Bl=`#e0d4d0`,Vl=`#d6cebc`,Hl=`#ece8dc`,Ul=`#dcdad0`,Wl=`#cfcdc3`,Gl=`#5b3a2a`,Kl=(e,t,n)=>new V(e,t,n),ql=8.5,Jl=1.5;function Yl(e){let t=(t,n,r,i,a,o=ql,s=0,c={})=>e.in(t,0,n,r,()=>{let t=[[-i/2,Jl],[i/2,Jl],[i/2,o]];s&&t.push([0,o+s]),t.push([-i/2,o]);let n=Mc(t),r=Mc([[-i/2-.07,-3],[i/2+.07,-3],[i/2+.07,Jl],[-i/2-.07,Jl]]);a&&a(n.holes,r.holes,i),e.shape(n,-.35,.35,`chbrick`,zl,14),e.shape(r,-.3,.37,`rock`,`#e6e1d6`),e.box(0,Jl,.02,i+.14,.035,.1,`rock`,`#e6e0d2`)}),n=(t,n=ql)=>{e.box(t,Jl,.055,.62,n-Jl-.3,.11,`chbrick`,Bl)},r=(t,n=ql)=>{e.box(0,n-1.58,.03,t,.09,.06,`chbrick`,Bl),e.box(0,n-1.49,.055,t,.52,.11,`chbrick`,Bl),e.box(0,n-.97,.09,t,.12,.18,`chbrick`,zl),e.box(0,n-.85,.13,t,.32,.06,`trim`,Hl)},i=(t,n,r=2.75,i=3.35)=>{for(let a of[-.66,.66])Wc(e,t,n+a,r,.98,i,`sash`);Gc(e,n,r,2.6);for(let t of[-1.29,0,1.29])e.box(n+t,r+i-.62,0,t?.24:.3,.26,.05,`stone`,Vl)},a=(t,n)=>e.as(`part`,()=>{for(let r of[-.46,.46])Kc(e,t,n+r,.52,.66,.52,2,1,.07)}),o=(t,n=ql)=>{e.box(t,n-.75,.36,.1,.5,.1,`trim`,Hl),e.plate([[t-.05,n-.7,.41],[t+.05,n-.7,.41],[t+.05,n-1.05,.19],[t-.05,n-1.05,.19]],.09,`trim`,Hl,Kl(0,.4,1)),e.box(t,.15,.17,.1,n-1.2,.1,`trim`,Hl);for(let n of[2.2,4.4,6.4])e.box(t,n,.15,.17,.05,.15,`trim`,Hl);e.box(t,.08,.3,.1,.1,.36,`trim`,Hl)},s=18.6,c=8.2,l=s/3;for(let[e,u]of[[c,0],[-8.2,Math.PI]])t(-12.7,e,u,s,(e,t)=>{for(let n=0;n<3;n++){let r=(n-1)*l*.94;i(e,r),a(t,r)}for(let e of[-1.5,-.5,.5,1.5])n(e*l*.95);r(s),o(s/2-1.1),o(-18.6/2+1.1)});t(-22,0,-Math.PI/2,c*2,t=>{for(let n of[-1,1]){let r=n*5.35;Wc(e,t,r,5.5,1.06,2.55,`sash`,{lights:2}),Gc(e,r,5.5,1.5),Xl(e,t,r),e.as(`part`,()=>{e.box(r,1.35,.75,2.1,.16,1.5,`cement`,`#cfc8b8`),e.box(r,-1.5,.74,1.9,2.85,1.46,`cement`,`#cbc4b4`);for(let t=0;t<5;t++)e.box(r,-1.5,1.65+t*.3,1.9,2.7-t*.28,.32,`cement`,`#cbc4b4`)});let i=n*7.75,a=Mc([[i-.575,Jl],[i+.575,Jl],[i+.575,8.95],[i-.575,8.95]]);a.holes.push(Mc([[i-.24,1.95],[i+.24,1.95],[i+.24,7.95],[i-.24,7.95]])),e.shape(a,0,.3,`chbrick`,Bl),e.box(i,Jl,-.1,1.15,7.449999999999999,.42,`chbrick`,zl),e.box(i,8.8,0,1.26,.12,.72,`chbrick`,Bl),e.box(i,8.95,-.1,1.42,.16,1.12,`stone`,Hl),e.box(i,9.11,-.1,1.62,.3,1.32,`stone`,Hl),eu(e,i,9.41,-.1,1.85)}},ql,7.05);for(let t of[-1,1])e.plate([[-22.42,9.05,t*7.9],[-22.42,16,0],[-21.7,16,0],[-21.7,9.05,t*7.9]],.3,`stone`,Hl),e.plate([[-22.34,9.4,t*7.12],[-22.34,15.7,0],[-21.9,15.7,0],[-21.9,9.4,t*7.12]],.12,`stone`,Vl);let u=(t,n,r,i,a)=>{let o=n-t,s=(t+n)/2;e.box(s,r-.26,i,o,.22,.06,`trim`,Hl),e.box(s,r-.16,i+a*.08,o,.12,.13,`trim`,Hl),e.box(s,r-.27,i-a*.26,o,.03,.52,`trim`,`#d9d5c8`)},d=(t,n,r,i=0)=>{for(let a of[-1,1])e.plate([[t[0],t[1]+.06,t[2]],[n[0],n[1]+.06,n[2]],[n[0]+a*i,n[1]-.13,n[2]+a*r],[t[0]+a*i,t[1]-.13,t[2]+a*r]],.04,`shingle`,`#33353a`)},f=(t,n)=>e.plate(t,.16,`shingle`,`#3d3f44`,n,.02),p=15.5,m=13.2,h=8.22,g=-.67,_=2.73;for(let e of[-1,1])f([[-21.75,p,0],[g,p,0],[2.05,m,e*_],[2.05,h,e*8.65],[-21.75,h,e*8.65]]),u(-21.75,-3.9,h,e*8.62,e);d([-21.75,p,0],[g,p,0],.22);let v=Kl(.6,1,0);f([[7.95,h,12.6],[7.95,h,-12.6],[2.05,m,-12.6],[2.05,m,12.6]],v),f([[2.05,m,_],[2.05,m,-2.73],[g,p,0]],v);let y=2.05,b=10.9;for(let i of[1,-1]){t(y,i*12.1,i>0?0:Math.PI,b,(t,r,i)=>{Wc(e,t,0,2.2,2.75,6.7,`rose`,{frame:.11}),Gc(e,0,2.2,3.2),e.plate([[-.13,9,.06],[.13,9,.06],[.2,9.62,.06],[-.2,9.62,.06]],.1,`stone`,Vl,Kl(0,0,1)),n(-i/2+.32),n(i/2-.32),a(r,0);for(let t of[-1,1])e.plate([[t*(i/2+.45),8.3,.42],[0,13.26,.42],[0,12.86,.42],[t*(i/2+.45),7.9,.42]],.08,`trim`,Hl,Kl(0,0,1)),e.plate([[t*(i/2+.45),8,.36],[0,12.940000000000001,.36],[0,12.9,0],[t*(i/2+.45),7.96,0]],.03,`trim`,`#d9d5c8`),e.box(t*(i/2+.28),7.88,.28,.4,.3,.34,`trim`,Hl),o(t*(i/2-.1))},ql,4.5);let s=i*10.149999999999999;for(let e of[1,-1])t(y+e*b/2,e>0?i*18.7/2:s,e*Math.PI/2,e>0?5.5:3.9000000000000004,(e,t,i)=>{n(-i/2+.3),n(i/2-.3),r(i)});let c=.45,l=4.6/5.45;f([[y,m,i*12.6],[y,m,i*1.5],[-3.8500000000000005,h,i*1.5],[-3.8500000000000005,h,i*12.6]]);for(let t of[-1,1]){let n=i*(t>0?9.9:10.4),r=t>0?4.8:3.8;e.box(y+t*5.86,ql-l*c-.16,n,.06,.22,r+.6,`trim`,Hl),e.box(y+t*5.94,ql-l*c-.06,n,.13,.12,r+.6,`trim`,Hl),e.plate([[y,13.26,i*12.6],[y,13.26,i*2.8],[y+t*.22,13.08,i*2.8],[y+t*.22,13.08,i*12.6]],.04,`shingle`,`#33353a`)}}let x=6.75;for(let[e,s]of[[x,0],[-6.75,Math.PI]])t(23.2/2,e,s,8.2,(e,t,s)=>{i(e,0),n(-s/2+.3,8.4),n(s/2-.3,8.4),r(s,8.4),a(t,0),o(s/2-.8,8.4)},8.4);t(15.7,0,Math.PI/2,x*2,null,8.4);let S=14.3,C=8.11,w=.75,T=10.1,E=16.15,D=7.2;for(let t of[-1,1])f([[w,S,0],[T,S,0],[E,C,t*D],[7.4,C,t*D]]),u(7.9,E,C,t*7.17,t),e.box(16.119999999999997,7.85,t*5.4,.06,.22,3.6,`trim`,Hl),e.box(16.2,7.949999999999999,t*5.4,.13,.12,3.7,`trim`,Hl),e.box(15.889999999999999,7.84,t*5.4,.5,.03,3.6,`trim`,`#d9d5c8`);f([[T,S,0],[E,C,D],[E,C,-7.2]],v),d([w,S,0],[T,S,0],.22);let O=5.5,k=6.7,A=(t,n)=>{Kc(e,t,n,2.4,1.15,2.05,2,4),Gc(e,n,2.4,1.5),e.box(n,4.45,.01,1.6,.22,.04,`chbrick`,Bl)};for(let[n,r]of[[k,0],[-6.7,Math.PI]])e.as(`part`,()=>t(37.7/2,n,r,6.300000000000001,(e,t)=>{A(e,0),a(t,0)},O));e.as(`part`,()=>t(22,0,Math.PI/2,k*2,e=>{for(let t of[-4.4,-1.5,1.5,4.4])A(e,t)},O));let j=16.8,M=7.2;for(let e of[-1,1])f([[15.719999999999999,8.33,e*3.5],[13.3,11,0],[j,11,0],[22.5,O,e*M],[15.719999999999999,O,e*M]],Kl(0,1,e*.7));f([[j,11,0],[22.5,O,M],[22.5,O,-7.2]],v),d([13.3,11,0],[j,11,0],.2);for(let e of[-1,1])u(15.719999999999999,22.5,5.48,e*(7.2-.02),e);e.box(22.48,5.22,0,.06,.22,14.4,`trim`,Hl),e.box(22.24,5.21,0,.5,.03,14.3,`trim`,`#d9d5c8`);for(let[t,n]of[[8.4,-3.6],[14.8,-2.5]])e.box(t,8.6,n,.95,7.2,.95,`chbrick`,Bl),e.box(t,15.8,n,1.05,.14,1.05,`chbrick`,zl),e.box(t,15.94,n,1.15,.14,1.15,`chbrick`,Bl),e.box(t,16.08,n,1.22,.12,1.22,`stone`,Vl);$l(e),e.as(`part`,()=>Ql(e))}function Xl(e,t,n){let r=1.36,i=Jl;t.push(jc(n,i,r,3.16)),Uc(e,n,3.98,.68),e.shape(jc(n,3.68,r,.98),-.2,.06,`trim`,Hl),e.box(n,3.82,-.04,1.86,.26,.2,`stone`,Hl),e.box(n,4.08,-.03,1.9200000000000002,.06,.24,`stone`,Hl);for(let[t,r]of[[-.34,.3],[0,.44],[.34,.3]])e.shape(jc(n+t,4.14,.17,r-.06),-.14,.03,`pane`,`#39454b`);for(let t of[-1,1])e.box(n+t*(r/2-.05),i,-.17,.1,2.48,.14,`trim`,Hl);Zl(e,n,i,1.1600000000000001,2.32,1)}function Zl(e,t,n,r,i,a,o=-.22){let s=r/a;for(let c=0;c<a;c++){let l=t-r/2+s*(c+.5);e.box(l,n,o-.03,s-.02,i,.05,`trim`,`#4c3022`);for(let t of[-1,1])e.box(l+t*(s/2-.08),n,o+.015,.14,i,.04,`trim`,Gl);for(let[t,r]of[[0,.24],[i*.3,.15],[i*.55,.13],[i-.16,.16]])e.box(l,n+t,o+.015,s-.04,r,.04,`trim`,Gl);e.box(l,n+.3,o+.008,s*.42,i*.3-.13,.03,`trim`,`#644030`),e.ball(l+s*(a>1&&c?-.36:.36),n+i*.46,o+.07,.035,`metal`,`#b39a5c`,1,8)}}function Ql(e){e.box(-25.75,-1.5,0,2.7,2.9,5.2,`cement`,`#cdc6b6`),e.box(-25.8,1.36,0,2.86,.09,5.3,`cement`,`#dbd4c4`);for(let t=0;t<7;t++){let n=1.4-(t+1)*.19;e.box(-27.27-t*.33,-1.5,0,.35,n+1.44,5.3,`cement`,`#c9c2b2`),e.box(-27.29-t*.33,n-.06,0,.37,.06,5.34,`cement`,`#dcd5c5`)}for(let t of[-1,1]){let n=Mc([[-24.45,-1.5],[-24.45,1.95],[-27.2,1.95],[-29.6,.55],[-29.6,-1.5]]);e.shape(n,t*2.86-.2,.4,`cement`,`#cfc8b8`),e.box(-25.85,1.95,t*2.86,2.75,.12,.56,`cement`,`#ded7c7`),e.plate([[-27.15,2.07,t*2.86-.28],[-27.15,2.07,t*2.86+.28],[-29.65,.62,t*2.86+.28],[-29.65,.62,t*2.86-.28]],.12,`cement`,`#ded7c7`);for(let[n,r,i]of[[-27.15,0,2.55],[-29.75,-1.5,1.15]])e.box(n,r,t*2.86,.6,i-r,.6,`cement`,`#d2cbbb`),e.box(n,i,t*2.86,.76,.12,.76,`cement`,`#ded7c7`),qc(e,n,t*2.86,[[.34,i+.12],[.05,i+.3]],4,`cement`,`#ded7c7`)}}function $l(e){let t=-21.7,n=-.2;e.box(-21.349999999999998,Jl,0,4.7,15.8,5.4,`chbrick`,zl),e.box(t,-3,0,5.6000000000000005,4.5,5.6000000000000005,`rock`,`#e6e1d6`),e.box(t,Jl,0,5.640000000000001,.05,5.640000000000001,`rock`,`#e6e0d2`),e.box(t,16.3,0,5.5600000000000005,.1,5.5600000000000005,`chbrick`,Bl),e.box(t,16.400000000000002,0,5.46,.76,5.46,`chbrick`,zl),e.box(t,17.14,0,5.6000000000000005,.16,5.6000000000000005,`chbrick`,Bl),e.in(-24.4,0,0,-Math.PI/2,()=>{for(let t of[-1,1])e.box(t*2.3000000000000003,Jl,-.36,.8,14.9,.72,`chbrick`,zl);let t=1.9000000000000001,r=2*t/6,i=14.55,a=new Mo;a.moveTo(-1.9000000000000001,16.35),a.lineTo(t,16.35),a.lineTo(t,i);for(let e=5;e>=0;e--){let t=-1.9000000000000001+r*(e+.5),n=r*.36;a.lineTo(t+n,i),a.lineTo(t+n,14.75),a.absarc(t,14.75,n,0,Math.PI,!1),a.lineTo(t-n,i)}a.lineTo(-1.9000000000000001,i),a.closePath(),e.shape(a,n,.2,`chbrick`,zl,8);for(let t=0;t<=6;t++)t%6&&e.box(-1.9000000000000001+r*t,14.42,-.13,r*.2,.13,.14,`chbrick`,Bl);e.in(0,0,n,0,()=>{let t=Mc([[-1.9500000000000002,Jl],[1.9500000000000002,Jl],[1.9500000000000002,16.35],[-1.9500000000000002,16.35]]),n=t.holes;Wc(e,n,0,6.42,2.15,6.95,`tall`,{frame:.1,rows:3});let r=2.5,i=4.2;n.push(jc(0,Jl,r,3.95)),Uc(e,0,i,1.25,3);for(let t of[-1,1])e.box(t*(r/2-.07),Jl,-.16,.14,2.7,.18,`trim`,Hl);e.box(0,3.7800000000000002,-.13,r,.1,.16,`trim`,Hl),Zl(e,0,Jl,2.2199999999999998,2.2800000000000002,2),e.as(`part`,()=>{e.shape(jc(0,3.8800000000000003,r,1.57),-.22,.08,`trim`,Hl);let t=new Mo;t.absarc(0,i,1.27,0,Math.PI,!1),t.absarc(0,i,1.09,Math.PI,0,!0),e.shape(t,-.16,.22,`stone`,Hl,20),e.box(0,4,.02,3.1,.24,.36,`stone`,Hl),e.box(0,4.24,.03,3.2,.07,.42,`stone`,Hl);for(let[t,n]of[[-.52,.5],[0,.78],[.52,.5]])e.shape(jc(t,4.36,.34,n),-.15,.05,`trim`,`#d8d3c5`),e.shape(jc(t,4.41,.24,n-.1),-.12,.04,`pane`,`#39454b`)}),e.shape(t,-.4,.4,`chbrick`,zl,16)}),e.box(0,6.12,-.02,5.5200000000000005,.2,.3,`stone`,Vl),e.box(0,6.32,-.02,5.6000000000000005,.07,.38,`stone`,Vl),e.box(0,6.25,-.14,2.7,.17,.4,`stone`,Vl)});for(let t of[-1,1])e.box(-24.02,6.12,t*2.73,.8,.2,.08,`stone`,Vl);qc(e,t,0,[[2.7,17.3],[3.1,17.32],[3.1,17.44],[2.98,17.52],[2.9,17.57],[2.9,18.02],[3,18.080000000000002],[3,18.18],[2.78,18.28],[2.7,18.32],[2.7,18.54],[2.55,18.64],[2.45,18.75]],4,`trim`,Ul);let r=18.75,i=2.15,a=22.85,o=24.18;e.box(t,r,0,2*i-.7,4.1,2*i-.7,`trim`,`#2e3130`);for(let n=0;n<4;n++)e.in(t,0,0,n*Math.PI/2,()=>e.in(0,0,i,0,()=>{let t=Mc([[-2.15,r],[i,r],[i,a],[-2.15,a]]);for(let n of[-1,1]){t.holes.push(jc(n*.6,19.25,.84,3));let i=jc(n*.6,19.17,1.02,3.17);i.holes.push(jc(n*.6,19.25,.84,3)),e.shape(i,0,.05,`trim`,`#e6e4da`),e.box(n*.6,19.11,.05,1.08,.09,.16,`trim`,`#e6e4da`);for(let t=0;t<12;t++){let r=19.27+t*.235,i=.84;e.plate([[n*.6-i/2,r+.15,-.26],[n*.6+i/2,r+.15,-.26],[n*.6+i/2,r,-.07],[n*.6-i/2,r,-.07]],.022,`trim`,`#84877f`)}for(let t of[1.98,1.5]){e.box(n*t,18.85,.06,.32,3.9399999999999995,.12,`trim`,`#e6e4da`);for(let r of[-.08,0,.08])e.box(n*t+r,19.15,.121,.03,3.1999999999999997,.012,`trim`,`#b9b8ae`);e.box(n*t,r,.08,.4,.22,.18,`trim`,Ul),e.box(n*t,22.59,.08,.38,.08,.18,`trim`,Ul),e.box(n*t,22.71,.09,.42,.14,.2,`trim`,Ul)}}e.shape(t,-.32,.32,`trim`,Ul,12);for(let t of[-1,1])e.box(t*1.9,23.63,.2,.84,.56,.12,`trim`,Ul)}));qc(e,t,0,[[2.2,22.830000000000002],[2.36,a],[2.36,22.98],[2.29,23.01],[2.29,23.35],[2.38,23.41],[2.44,23.450000000000003],[2.7,23.51],[2.74,23.610000000000003],[2.74,23.67],[2.3,23.720000000000002],[2.3,24.08],[2.38,24.1],[2.38,o]],4,`trim`,Ul);for(let n of[-1,1])for(let r of[-1,1]){let i=t+n*1.98,a=r*1.98;e.box(i,o,a,.6,.12,.6,`trim`,Ul),e.cyl(i,24.3,a,.2,.1,.14,`trim`,Wl,12),e.ball(i,24.7,a,.3,`trim`,Ul,.95,18),e.cyl(i,24.68,a,.315,.315,.05,`trim`,Wl,18),e.cyl(i,24.96,a,.07,.04,.1,`trim`,Wl,8),e.box(i,25.04,a,.05,.5,.05,`metal`,`#e2e0d8`),e.box(i,25.3,a,.05,.05,.3,`metal`,`#e2e0d8`)}let s=1.62,c=2*s*Math.tan(Math.PI/8);qc(e,t,0,[[1.86,o],[1.86,24.38],[1.76,24.46],[1.7,24.54]],8,`trim`,Wl);for(let n=0;n<8;n++){let r=n*Math.PI/4;e.in(t+Math.cos(r)*s,0,-Math.sin(r)*s,r+Math.PI/2,()=>{let t=24.52,n=Mc([[-c/2,t],[c/2,t],[c/2,27.13],[-c/2,27.13]]),r=.8,i=jc(0,24.56,r,2.24);n.holes.push(i),e.shape(n,-.2,.2,`trim`,Ul,12);let a=jc(0,24.5,1,2.4);a.holes.push(jc(0,24.56,r,2.24)),e.shape(a,0,.05,`trim`,`#e6e4da`,12);for(let t of[-1,1])e.box(t*.47000000000000003,26.34,.03,.2,.08,.12,`trim`,`#e6e4da`);e.box(0,24.56,-.08,r,.06,.1,`trim`,Ul),e.box(0,25.08,-.08,r,.06,.12,`trim`,Ul);for(let t=0;t<4;t++)qc(e,(t-1.5)*.2,-.08,[[.03,24.62],[.055,24.74],[.024,24.88],[.035,25.08]],13,`trim`,Ul,!1)});let i=r+Math.PI/8,a=s/Math.cos(Math.PI/8);e.in(t+Math.cos(i)*a,0,-Math.sin(i)*a,i+Math.PI/2,()=>{e.box(0,24.48,0,.3,.24,.22,`trim`,Ul),e.box(0,24.68,0,.22,2.3,.16,`trim`,`#e6e4da`),e.box(0,26.84,0,.28,.07,.22,`trim`,Ul),e.box(0,26.939999999999998,0,.32,.12,.26,`trim`,Ul),e.box(0,27.18,.06,.36,.24,.4,`trim`,Ul)})}qc(e,t,0,[[1.4,27.08],[1.74,27.08],[1.74,27.24],[1.84,27.32],[2.04,27.38],[2.08,27.48],[2.08,27.54],[1.84,27.6]],8,`trim`,Ul);let l=1.72,u=27.7;qc(e,t,0,[[1.78,27.58],[1.78,u]],32,`trim`,Wl);let d=new ps(l,40,16,0,Math.PI*2,0,Math.PI/2);d.scale(1,1.02,1),d.translate(t,u,0),e.add(d,`dome`,`#dedfd9`,.01);for(let n=0;n<16;n++){let r=(n+.5)*Math.PI/8,i=new ao(Array.from({length:9},(e,n)=>{let i=n/8*1.45;return Kl(t+Math.cos(r)*Math.cos(i)*l,u+Math.sin(i)*l*1.02,-Math.sin(r)*Math.cos(i)*l)}));e.add(new _s(i,12,.022,5),`dome`,`#d2d3cc`,.01)}qc(e,t,0,[[.34,29.4],[.3,29.499999999999996],[.16,29.58],[.12,29.759999999999998],[.17,29.819999999999997],[.1,29.919999999999998]],16,`trim`,Wl),e.as(`part`,()=>{let n=`#4a4843`,r=29.869999999999997,i=31.29;for(let a of[-.075,.075])e.box(t,r,a,.05,2.1,.045,`metal`,n),e.box(t,i+a-.022,0,.05,.045,1.3,`metal`,n);for(let i=1;i<10;i++)e.box(t,r+i*.21,0,.035,.035,.2,`metal`,n);for(let r=-3;r<=3;r++)e.box(t,31.189999999999998,r*.2,.035,.2,.03,`metal`,n);for(let[r,a,o,s]of[[0,31.97,0,1],[.68,i,1,0],[-.68,i,-1,0]]){e.ball(t,a+s*.08,r+o*.06,.075,`metal`,n,1,8);for(let i of[-1,1])e.ball(t,a+(o?i*.12:0),r+(o?0:i*.12),.065,`metal`,n,1,8)}})}function eu(e,t,n,r,i){let a=`#f1eee5`,o=[[0,.15],[.04,.165],[.12,.15],[.3,.128],[.5,.115],[.58,.105],[.66,.118],[.74,.12],[.79,.085],[.82,.045]],s=[],c=(e,a)=>{let[s,c]=o[e],l=a/26*Math.PI*2,u=1+(1-Math.min(1,s/.7))*.09*Math.sin(l*7+s*5),d=1+(s>.55?.28:0);return[t+Math.cos(l)*c*i*u*d,n+s*i,r+Math.sin(l)*c*i*u*.82]};for(let e=0;e<o.length-1;e++)for(let t=0;t<26;t++){let n=c(e,t),r=c(e,t+1),i=c(e+1,t),a=c(e+1,t+1);s.push(...n,...i,...a,...n,...a,...r)}let l=new un;l.setAttribute(`position`,new G(s,3)),l.computeVertexNormals(),e.add(l,`trim`,a,.01),e.ball(t,n+i*.885,r,i*.062,`trim`,a,1.25,14);{let o=new ps(i*.08,14,10,0,Math.PI*2,0,1.9);o.scale(1,1.25,1),o.translate(t,n+i*.885,r-i*.018),e.add(o,`trim`,a,.01)}let u=(t,n,r,o)=>{let s=Kl(...t),c=Kl(...n),l=s.distanceTo(c),u=new Co(o*i,r*i,l,9);u.applyMatrix4(new U().makeRotationFromQuaternion(new Ee().setFromUnitVectors(Kl(0,1,0),c.clone().sub(s).normalize())).setPosition(s.add(c).multiplyScalar(.5))),e.add(u,`trim`,a,.01)};for(let o of[-1,1])u([t+o*i*.125,n+i*.74,r],[t+o*i*.17,n+i*.56,r+i*.05],.04,.05),u([t+o*i*.17,n+i*.57,r+i*.04],[t+o*i*.23,n+i*.46,r+i*.15],.052,.032),e.ball(t+o*i*.24,n+i*.445,r+i*.165,i*.024,`trim`,a,1.2,8)}const tu={doc:[[26.8,6.9,`s`,1.6],[26.8,8.3,`s`,1.3],[26.5,9.3,`s`,1.4],[26.9,15.5,`c`,.9],[34,15.7,`c`,1.2],[27.1,19.8,`s`,1.3],[26.9,20.7,`s`,1.1],[27,22.1,`s`,1.2],[18.5,17.9,`x`,1.2],[20.1,19.1,`s`,.4],[20.5,20.6,`s`,.6],[17.6,21.6,`s`,.6],[21.2,23.8,`s`,1],[21,25.2,`x`,1.3],[21,26.9,`s`,1.2],[17.8,25.9,`c`,1.7],[17.8,27.1,`s`,1.4],[26.9,27.6,`c`,1.2],[40.4,20.7,`s`,1.1],[44.7,24.7,`c`,1.5],[43.9,25.6,`s`,1],[44,26.6,`s`,1.1],[43.9,27.5,`s`,1],[43.9,28.5,`s`,1.3],[43.9,29.6,`s`,1.1],[32.6,18.6,`f`,0],[31.6,21.1,`f`,0],[32.1,23.1,`f`,0],[33.1,25.6,`f`,0],[32.6,26.6,`f`,0],[32.2,27.3,`f`,0],[32.3,28.6,`f`,0],[39.1,21.4,`f`,0]],part:[[33.2,10.4,`s`,.9],[30.6,4.9,`f`,0],[25.7,1.4,`x`,1.3],[25.3,3.1,`f`,0],[24.3,-.6,`f`,0],[50.4,26.7,`f`,0],[58.5,27.2,`c`,2.5],[61.1,25.9,`c`,2.1],[67,29.5,`c`,1.6],[56.4,25.9,`f`,0],[59.4,25.5,`f`,0],[66.3,27.3,`c`,1.8],[69.5,29.5,`c`,1.6],[64.9,26.8,`f`,0],[57.2,19.7,`s`,.8],[56,17.9,`f`,0],[48.2,10.1,`f`,0],[69.2,26.9,`s`,.5],[64.7,14.2,`s`,1.1],[62.8,22.4,`s`,.8],[68.2,19.4,`c`,2.3],[67.9,23.6,`c`,1.8],[74.6,25.2,`c`,1.7],[75.2,19.9,`c`,1.9],[75.5,17.6,`s`,1.1],[75.6,15,`c`,1.6],[75.8,12.5,`s`,1.3],[76,10.2,`c`,1.8],[80,11.6,`s`,1.2],[79.6,15.5,`x`,1.1],[78.9,22.9,`c`,1.8],[79.2,20.5,`s`,.8],[76.9,2.8,`s`,1.1],[78.3,-13.6,`s`,.9],[65.3,7.7,`c`,3.4],[65.5,-.1,`s`,1.2],[57.6,5.8,`s`,.9],[57.9,1.1,`s`,1],[58.6,-4.2,`c`,1.7],[58.8,-5.7,`c`,1.7],[49.6,6.1,`s`,1],[53.7,6.4,`s`,.5],[53.7,4.3,`s`,.6],[50,-.2,`s`,.9],[50.2,-3.7,`c`,1.5],[44.8,5.4,`s`,1.1],[43.8,-1.4,`s`,.6],[66.8,-12.3,`x`,1.7],[38.3,-6.6,`s`,1.2],[38.3,-8,`s`,1.1],[38,-2.6,`s`,1.2],[33.7,-.3,`s`,1.2],[33.5,1.3,`s`,.8],[37.3,5,`c`,1.6],[37.1,7.4,`c`,1.7],[47.9,19.3,`c`,1.5],[48.1,15.2,`s`,1.1],[44.1,14.7,`s`,.9],[44.1,12.5,`s`,1.2],[43.7,18.7,`c`,1.5],[39.7,16.5,`s`,1]]};function nu(e,t,n,r,i,a,o,s,c,l=t()*6.3){let u=new ls(1,1),d=u.attributes.position,f=u.attributes.normal,p=[t()*6,t()*6,t()*6],m=Math.cos(l),h=Math.sin(l);for(let e=0;e<d.count;e++){let t=d.getX(e),c=d.getY(e),l=d.getZ(e),u=1+.13*Math.sin(t*3.3+p[0])+.13*Math.sin(c*4.1+p[1])*Math.cos(t*2+p[2])+.12*Math.sin(l*3.7+p[2]);t*=a*u,c*=o*u,l*=s*u;let g=t/a/a,_=c/o/o,v=l/s/s,y=Math.hypot(g,_,v);d.setXYZ(e,n+t*m+l*h,r+c,i-t*h+l*m),f.setXYZ(e,(g*m+v*h)/y,_/y,(-g*h+v*m)/y)}e.add(u,`cement`,c,.09)}const ru=[`#e4decd`,`#d9d2bf`,`#ece7d9`,`#cfc7b4`,`#ddd3bd`],iu=[`#b5ad9b`,`#a39b8a`,`#c4bca9`,`#978d7d`,`#b9a992`,`#cbc4b3`];function au(e){let t=Ec(1935);e.in(0,0,0,Math.PI*.89,()=>{let n=e=>e<1.2?3.15-e*.42:2.65-(e-1.2)*.36,r=(e,t,n=0)=>Math.abs(e)<.8+n&&(t<1.9||Math.hypot(e,t-1.9)<.8+n);e.cyl(0,-1,-.5,1.7,.8,5,`cement`,`#7d7566`,14);{let t=[],i=(e,t)=>{let r=n(t)-.02+.05*Math.sin(e*9+t*5);return[Math.cos(e)*r,t,Math.sin(e)*r*.84]};for(let e=0;e<22;e++)for(let n=0;n<60;n++){let a=n/60*6.2832,o=(n+1)/60*6.2832,s=-.4+e/22*4.75,c=-.4+(e+1)/22*4.75,l=i(a,s),u=i(o,s),d=i(o,c),f=i(a,c);l[2]+u[2]>0&&r((l[0]+u[0])/2,(s+c)/2,.1)||t.push(...l,...f,...d,...l,...d,...u)}let a=new un;a.setAttribute(`position`,new G(t,3)),a.computeVertexNormals(),e.add(a,`cement`,`#cdc5b3`,.02)}for(let i=.1;i<4.3;){let a=i<1.5,o=a?.4:.31,s=n(i),c=Math.round(6.283*s/(o*1.55));for(let n=0;n<c;n++){let l=(n+(t()-.5)*.35)/c*6.283+i*2.1,u=Math.cos(l)*s,d=Math.sin(l)*s*.84;if(d>0&&r(u,i,.22))continue;let f=o*(.62+t()*.62),p=-l+Math.PI/2+(t()-.5)*.5;if(nu(e,t,u*.985,i+(t()-.5)*.2,d*.985,f*(1+t()*.35),f*(.7+t()*.3),f*.62,(a?iu:t()>.25?ru:iu)[t()*5|0],p),t()>.45){let n=l+.5/c*6.283;(d<0||!r(Math.cos(n)*s,i+o*.6,.2))&&nu(e,t,Math.cos(n)*s*.985,i+o*.62,Math.sin(n)*s*.84*.985,.15+t()*.08,.13,.13,iu[t()*6|0],p)}}i+=o*1.24}for(let[n,r]of[[-.95,5.6],[1,5.2]])for(let i=4;i<r;i+=.3){let a=Math.max(.2,Math.min(.72,(r-i)*.55)),o=Math.max(3,Math.round(a*9));for(let r=0;r<o;r++){let s=r/o*6.283+i*3,c=.27+t()*.09;nu(e,t,n+Math.cos(s)*a,i,-.15+Math.sin(s)*a*.9,c*1.1,c*.85,c,ru[t()*5|0])}}for(let n=0;n<26;n++){let n=t()*6.283,r=Math.sqrt(t())*1.25;nu(e,t,Math.cos(n)*r,4.05+t()*.12,Math.sin(n)*r*.85-.1,.36,.24,.34,ru[t()*5|0])}e.box(-.95,5.5,-.15,.1,.62,.1,`cement`,`#ece7da`),e.box(-.95,5.82,-.15,.38,.1,.1,`cement`,`#ece7da`);for(let n of[-1,1])for(let r=0;r<9;r++)for(let i=0;i<2-(r>6);i++){let a=r/8;nu(e,t,n*(2.75+a*.95),.16+i*.36,.9+a*2.1+(t()-.5)*.12,.33,.25,.29,iu[t()*6|0])}e.as(`guess`,()=>{for(let r=.15;r<1.95;r+=.37)for(let i of[-1,1])for(let a of[1.3,1.85,2.35])a<n(r)*.84+.1&&nu(e,t,i*1.02,r,a,.24,.23,.34,ru[t()*5|0],0);for(let r=0;r<=10;r++){let i=r/10*Math.PI,a=1.9+Math.sin(i)*1.04;for(let r of[1.35,1.8])r<n(a)*.84+.15&&nu(e,t,Math.cos(i)*1.04,a,r,.23,.2,.3,ru[t()*5|0],0)}e.box(0,-.3,1.75,1.7,.42,1.3,`cement`,`#c9c2b1`),e.box(0,.1,1.62,.66,.62,.56,`cement`,`#ddd7c8`),e.box(0,.72,1.62,.78,.08,.68,`cement`,`#e6e1d4`),eu(e,0,.8,1.62,1.4)})})}const ou={posts:[[-54,-17.4],[-54.1,-22.2],[-54.1,-26.9,1],[-54,-28.4,1],[-53.8,-33],[-53.5,-37.6]],gate:2};function su(e,t){let n=Ec(36),r=ou.posts;r.forEach(([i,a,o],s)=>{let c=t(i,a),l=o?1.32:1.02;e.in(i,c,-a,0,()=>{e.box(0,-.4,0,.4,.4+l,.4,`cement`,`#ded8c8`),e.box(0,l,0,.5,.09,.5,`cement`,`#e8e3d6`),o||e.ball(0,l+.25,0,.2,`cement`,`#ece8dc`,1,14)});let u=r[s+1];if(!u||s===ou.gate)return;let d=Math.hypot(u[0]-i,u[1]-a),f=Math.round(d/.42),p=(e,n)=>{let r=i+(u[0]-i)*e,o=a+(u[1]-a)*e;return[r,t(r,o)+n,-o]};for(let t=0;t<f;t++)for(let r=0;r<2;r++){let i=p((t+.5+(r?.4:0)*(t<f-1))/f,.06+r*.2);nu(e,n,i[0],i[1],i[2],.17,.15,.25,(r?ru:iu)[n()*5|0],(n()-.5)*.3)}let m=p(0,.36),h=p(1,.36),g=e=>[[e[0]-.17,e[1],e[2]],[e[0]+.17,e[1],e[2]]];e.plate([g(m)[0],g(m)[1],g(h)[1],g(h)[0]],.1,`cement`,`#e2dccd`);let _=p(0,.82),v=p(1,.82);e.plate([[_[0]-.05,_[1],_[2]],[_[0]+.05,_[1],_[2]],[v[0]+.05,v[1],v[2]],[v[0]-.05,v[1],v[2]]],.1,`cement`,`#dcd6c7`)})}function cu(e,t){let n=Ec(303),r=[`#e9e5db`,`#dedacf`,`#f0ede5`,`#c9c6be`,`#b7b4ac`],i=(t,n,r,i,a,o=0)=>{let s=new ss(t,{depth:n-.04,bevelEnabled:!0,bevelSize:.018,bevelThickness:.02,bevelSegments:2,curveSegments:8});s.translate(0,0,-n/2+.02),s.rotateX(o),s.translate(0,r,i),e.add(s,`cement`,a,.03)},a=(e,t,n,r,a,o=0)=>i(Mc([[-e/2,0],[e/2,0],[e/2,t],[-e/2,t]]),n,r,o,a),o=[(e,t)=>jc(0,0,e,t),(e,t)=>{let n=new Mo,r=e/2,i=r*.72,a=t-i;return n.moveTo(-r,0),n.lineTo(r,0),n.lineTo(r,a),n.lineTo(i,a),n.absarc(0,a,i,0,Math.PI,!1),n.lineTo(-r,a),n.closePath(),n},(e,t)=>{let n=new Mo,r=e/2;return n.moveTo(-r,0),n.lineTo(r,0),n.lineTo(r,t*.66),n.quadraticCurveTo(r*.95,t*.9,0,t),n.quadraticCurveTo(-r*.95,t*.9,-r,t*.66),n.closePath(),n},(e,t)=>Mc([[-e/2,0],[e/2,0],[e/2,t*.86],[e*.34,t],[-e*.34,t],[-e/2,t*.86]])],s=(e,t,n,r=e*.58,a=Math.max(.09,e*.1))=>{let o=e*.66;i(Mc([[-a/2,0],[a/2,0],[a/2,o-a/2],[r/2,o-a/2],[r/2,o+a/2],[a/2,o+a/2],[a/2,e],[-a/2,e],[-a/2,o+a/2],[-r/2,o+a/2],[-r/2,o-a/2],[-a/2,o-a/2]]),a,t,0,n)};for(let c of[`doc`,`part`])e.as(c,()=>{for(let[l,u,d,f]of tu[c]){let c=r[Math.min(4,n()*n()*6|0)],p=n(),m=f;e.in(l,t(l,u),-u,Math.PI/2+(n()-.5)*.1,()=>{if(d===`f`)e.box(0,-.3,0,.98,.44,2.05,`cement`,`#d8d3c6`,.04),a(.86,.1,1.9,.14,`#efece3`),p>.4&&a(.74,.3,.22,.2,`#e6e2d7`,-.8);else if(d===`s`)a(.86,.34,.4,-.16,`#cbc7bc`),i(o[p*4|0](.5+n()*.16,Math.max(.4,m-.18)),.13,.18,0,c,(n()-.5)*.07);else if(d===`x`)a(.78,.3,.62,-.12,`#cbc7bc`),a(.5,.22,.4,.18,`#d8d4c9`),s(Math.max(.9,m-.3),.4,c);else if(m>3)a(1.7,.5,1.7,-.2,`#cfcabd`),a(1.2,.4,1.2,.3,`#dad5c9`),a(.75,.5,.75,.7,`#e4e0d5`),s(m-.9,1.2,`#f0ede4`,1.35,.19);else{let t=Math.max(1.35,m),n=t/1.7;a(.92*n,.34,.92*n,-.14,`#c6c2b7`),a(.7*n,.16,.7*n,.2,`#d5d1c6`),a(.5*n,.5*n,.5*n,.36,c),a(.62*n,.08,.62*n,.36+.5*n,`#e6e2d8`);let r=.44+.5*n,i=t-r;if(p<.55){let t=new Co(.1*n,.24*n,i*.86,4,1).toNonIndexed();t.rotateY(Math.PI/4),t.computeVertexNormals(),t.translate(0,r+i*.43,0),e.add(t,`cement`,c,.03);let a=new wo(.1*n,i*.14,4).toNonIndexed();a.rotateY(Math.PI/4),a.computeVertexNormals(),a.translate(0,r+i*.93,0),e.add(a,`cement`,c,.03)}else e.cyl(0,r,0,.15*n,.12*n,i*.55,`cement`,c,14),e.cyl(0,r+i*.55,0,.2*n,.2*n,.06,`cement`,c,14),p<.8?s(i*.45,r+i*.55+.05,c):e.ball(0,r+i*.55+.18*n,0,.15*n,`cement`,c,1.15,12)}})}})}const J=`#efebdf`,lu=`#8b8274`,uu=`#756c60`,du=`#46474b`,fu=`#a9a79f`,pu=`#6f675b`,mu=`#5f5347`,Y=(e,t,n,r,i)=>({u:e,y:t,w:n,h:r,...i}),hu=(e,t)=>({t:`d`,u:e,...t}),gu=(e,t,n,r)=>({t:`g`,u:e,w:t,h:n,...r}),_u={E:`doc`,N:`doc`},vu={E:`doc`,N:`part`},yu={E:`doc`,N:`doc`,S:`part`},bu=(e,t,n,r={})=>({id:e,box:t,spec:{h:n,rise:1.3,wall:lu,wmat:`board`,rc:pu,corner:!1,base:.15,over:.25,seen:_u,trim:`#cfc8b8`,...r}}),xu=(e,t,n,r={})=>({id:e,box:t,spec:{h:n,rise:2.4,wall:J,rc:pu,seen:_u,...r}}),Su=[{id:`church`,box:[-24.6,22.2,-12.2,12.2],top:32,flat:9,make:e=>Yl(e)},{id:`gagnon`,box:[-41.8,-26.2,56.8,70.6],top:10.5,make:Tu},{id:`hermary`,box:[66.5,80,62,77.5],top:9,make:Eu},{id:`rw`,box:[-82,-65.2,-21.6,-8.2],top:8.5,make:Ou},{id:`gobeil`,box:[-78,-60.5,121,140],top:9.5,make:ku},{id:`dubord`,box:[-114.5,-104.3,56,66.5],top:8.6,make:ju},{id:`wmagnan`,box:[-76,-62.6,60.2,72],top:7.5,make(e){Nu(e,this),Cu(e,this,[-76,-64,60.8,67.2],{h:3.5,rise:2.9,wall:J,rc:`#6b6a67`,seen:{E:`doc`,N:`doc`,S:`part`},open:{E:[Y(-1.7,1.1,1,1.4),Y(1.7,1.1,1,1.4),Y(-.42,4.05,.62,1.15,{cols:1}),Y(.42,4.05,.62,1.15,{cols:1})],S:[Y(-4.2,1.1,1,1.4,{tag:`guess`})]},skip:`S`,chim:[{x:-2,y:5,z:0,h:2.3,tag:`guess`}]}),Cu(e,this,[-73,-62.6,67.2,72],{h:2.5,rise:.9,roof:`shed`,high:`W`,wall:J,rc:`#77756f`,seen:{E:`doc`,N:`doc`},open:{E:[Y(0,.9,.9,1.1)]}})}},{id:`smallstore`,box:[-77.5,-67.8,-3.6,2.6],top:7,spec:{h:3.3,rise:3.1,wall:J,rc:`#8b9183`,seen:{E:`doc`,N:`doc`,S:`part`},open:{E:[hu(0,{w:1}),Y(-1.9,.9,1.1,1.4),Y(1.9,.9,1.1,1.4),Y(-.7,4,.7,1.1),Y(.7,4,.7,1.1)],N:[Y(-1.5,1,.9,1.3,{tag:`part`}),Y(2,1,.9,1.3,{tag:`part`})]}}},{id:`demers`,box:[-131,-113.6,12,27],top:8.5,make(e){Cu(e,this,[-131,-118.6,12,27],{h:4.3,rise:3.6,ridge:`z`,wall:`#d9d2c2`,rc:fu,seen:{E:`doc`,N:`doc`},open:{N:[Y(-2.5,1.2,.9,1.4,{tag:`part`}),Y(2.5,1.2,.9,1.4,{tag:`part`}),Y(0,4.9,.9,1.2,{tag:`part`})],E:[Y(4.6,1.2,.9,1.4,{tag:`part`})]},sides:{N:{wall:`#8d8377`}}}),Cu(e,this,[-118.6,-113.6,13,22.6],{h:4.2,roof:`flat`,wall:J,rc:fu,skip:`W`,seen:{E:`doc`,N:`doc`},open:{E:[Y(-3.1,1,1.7,1.6,{cols:3,tag:`part`}),hu(-.9,{dbl:!0,w:1.5,tag:`part`}),Y(1.1,1,1.5,1.6,{cols:3,tag:`part`}),Y(3.4,1,1,1.6,{tag:`part`}),...vl(4,9,2.95,.8,.8,{cols:1,tag:`part`})],N:[Y(0,1,1,1.5,{tag:`part`})]}});let[t,n]=wu(this.box);e.in(-113.6-t,0,-(17.8-n),Math.PI/2,()=>e.as(`guess`,()=>{el(e,.9,.4,3,4,{w:.62,h:.3,d:.33}),el(e,-3.9,.42,2,3,{w:.62,h:.3,d:.33})}))}},{id:`charbonneau`,box:[-143.5,-130.4,-8,.4],top:6,make(e){Cu(e,this,[-142.5,-130.6,-6,.4],{h:2.7,rise:2.5,wall:J,rc:pu,seen:{E:`doc`,N:`doc`},open:{E:[Y(-1.6,1,.95,1.3,{tag:`part`}),hu(.3,{tag:`part`}),Y(2,1,.8,1.3,{tag:`part`})],N:[Y(-2.5,1,.9,1.2,{tag:`part`}),Y(2.4,1,.9,1.2,{tag:`part`})]}}),Cu(e,this,[-143.5,-133,-9.4,-6],{h:2.2,rise:.8,roof:`shed`,high:`N`,wall:uu,wmat:`board`,corner:!1,rc:du,skip:`N`,seen:{E:`part`},open:{E:[gu(0,2,1.9,{color:`#4a4037`,tag:`guess`})]}})}},{id:`vaugeois`,box:[-88,-71.6,-50,-36],top:7.4,make:Au},{id:`coop`,box:[-144,-120.4,-62.4,-53.4],top:5.5,make(e){Cu(e,this,[-144,-129,-62.4,-53.4],{h:3.3,roof:`shed`,high:`S`,rise:.8,wall:J,rc:fu,seen:{E:`doc`,N:`doc`},open:{N:[Y(-4,1.2,1,1.2,{tag:`part`}),Y(0,1.2,1,1.2,{tag:`part`}),Y(4,1.2,1,1.2,{tag:`part`})]}}),Cu(e,this,[-129,-120.4,-62,-54],{h:2.5,rise:1,wall:J,rc:fu,skip:`W`,seen:{E:`doc`,N:`doc`},open:{E:[gu(-1.8,2.4,2.1,{color:`#8c877a`,tag:`part`}),hu(1.6,{tag:`part`})],N:[Y(0,1,1.2,1.1,{tag:`part`})]}});let[t,n]=wu(this.box);e.in(-120.4-t,0,-(-58-n),Math.PI/2,()=>e.as(`guess`,()=>{el(e,2.6,.45,2,4,{w:.62,h:.3,d:.33}),el(e,-.25,.4,2,3,{w:.62,h:.3,d:.33})}))}},{id:`school`,box:[-214.6,-198,-4.5,15.3],top:9.4,make:Mu},{id:`convent`,box:[-226,-216,58.4,76],top:9,spec:{h:4.6,rise:3.6,ridge:`z`,wall:J,rc:`#55524e`,base:1,seen:{E:`doc`,N:`doc`,S:`part`},open:{E:[...vl(8,16,1.9,.95,1.6,{tag:`doc`}).filter((e,t)=>t!==4),hu(1,{y:1,tag:`part`})],S:[...vl(3,8,1.9,.95,1.6,{tag:`part`}),Y(0,5.3,.9,1.3,{tag:`part`})],N:[...vl(3,8,1.9,.95,1.6,{tag:`part`})]},chim:[{x:0,y:7.5,z:-3,h:2,tag:`guess`}]}},{id:`andringa`,box:[-196,-187,13.6,21.6],top:6.5,spec:{h:2.7,rise:2.9,wall:J,rc:pu,seen:vu,open:{E:[Y(-2.3,.9,1,1.3,{tag:`part`}),hu(0,{tag:`part`}),Y(2.3,.9,1,1.3,{tag:`part`}),Y(0,3.4,.9,1,{tag:`part`})]}}},{id:`rectory`,box:[-32.4,-9,-54.4,-45.4],top:9.5,make:Pu},{id:`grotto`,box:[-52.6,-44.6,-47.6,-40.4],top:6.2,make:au},{id:`kiosk`,box:[-76,-73.2,54.6,57.2],top:4.4,make:Fu},{id:`well`,box:[-81.2,-78.8,54.8,57.2],top:2.4,make:Iu},bu(`u-farm`,[32.2,37.4,92.4,97.4],2.8,{rise:1.3,ridge:`z`,rc:`#8f8d86`}),{id:`u-barn`,box:[14,33,104.6,111],top:5.6,make(e){Cu(e,this,[23.5,33,104.6,111],{h:2.7,rise:2,wall:lu,wmat:`board`,corner:!1,base:.15,over:.3,rc:fu,seen:{E:`doc`,N:`doc`,S:`part`},open:{S:[gu(0,2.4,2.1,{color:`#5b5144`,tag:`guess`})]}}),Cu(e,this,[14,23.5,104.6,111],{h:3,rise:2.1,wall:lu,wmat:`board`,corner:!1,base:.15,over:.3,rc:`#8f8d86`,skip:`E`,seen:{N:`doc`,S:`part`}})}},{id:`u-windmill`,box:[7.6,10.4,102.6,105.4],top:12.5,make:Lu},bu(`u-gagnon-shed`,[-16.4,-11.2,76,81.4],2.5,{wall:J,wmat:`clap`,rc:fu,corner:!0,rise:1.4,open:{E:[gu(0,2.2,2,{color:`#cfc9ba`,tag:`part`})]}}),{id:`u-across`,box:[-42.4,-32,119.6,128],top:4.6,make(e){Cu(e,this,[-39,-32,119.6,125.4],{h:2.6,rise:1.2,wall:J,rc:fu,seen:_u,open:{E:[Y(-1.3,.9,.8,1,{tag:`part`}),hu(.9,{tag:`part`})]}}),Cu(e,this,[-42.4,-38,125.4,129],{h:2.3,rise:1,wall:J,rc:fu,seen:vu})}},bu(`u-open`,[-73,-67,113,117.4],2.4,{roof:`shed`,high:`S`,rise:.6,rc:fu,open:{E:[gu(0,3.4,1.9,{color:`#38332d`,tag:`part`})]}}),{id:`u-westhouse`,box:[-377,-368.5,47.6,56.2],top:7,spec:{h:3,rise:3.2,wall:J,rc:pu,seen:vu,open:{E:[Y(-2.3,.9,1,1.3,{tag:`part`}),Y(2.3,.9,1,1.3,{tag:`part`})],S:[hu(0,{tag:`guess`})]}}},bu(`u-tall`,[-91.4,-86.2,96,100.6],3.3,{wall:uu,rise:1.9,rc:mu,open:{E:[Y(0,1.3,.8,1,{tag:`part`})]}}),{id:`u-north1`,box:[-121,-109.6,97,108.6],top:6,make(e){Cu(e,this,[-116.6,-110,102,108.4],{h:3.2,rise:2.3,wall:J,rc:fu,seen:_u,open:{E:[Y(-1.5,1,.9,1.2,{tag:`part`}),Y(1.5,1,.9,1.2,{tag:`part`})],N:[Y(0,1,.9,1.2,{tag:`part`})]}}),Cu(e,this,[-120.4,-116.6,101.4,106],{h:2.5,rise:1.2,wall:J,rc:fu,seen:vu})}},bu(`u-s1`,[-122,-116,91,96],2,{rc:pu}),bu(`u-s2`,[-108,-102,113.6,118],2,{rc:fu}),bu(`u-s3`,[-112,-106,121,125.4],2.3,{rc:fu,wall:`#a39a8b`}),xu(`u-north2`,[-145.6,-131.6,106,112.4],2.8,{rc:fu,rise:2.3,open:{E:[Y(-1.5,1,.9,1.2,{tag:`part`}),Y(1.5,1,.9,1.2,{tag:`part`})],N:[Y(-3,1,.9,1.2,{tag:`part`}),Y(3,1,.9,1.2,{tag:`part`})]}}),bu(`u-s4`,[-154.6,-149,115,120],2.2,{wall:J,rc:fu,seen:vu}),bu(`u-s5`,[-206,-200,86.6,92],3,{wall:uu,rc:mu,seen:vu,rise:2}),xu(`u-west1`,[-152.4,-142.4,56,67],2.7,{rise:3,rc:fu,open:{E:[Y(-3,1,.9,1.3),Y(-1,1,.9,1.3),Y(1.2,1,.9,1.3),Y(3.4,1,.9,1.3),Y(0,3.6,.9,1.1)],N:[Y(-2,1,.9,1.2,{tag:`part`}),Y(2,1,.9,1.2,{tag:`part`})]}}),{id:`u-west2`,box:[-187,-176,53.6,65],top:6,make(e){Cu(e,this,[-187,-176.2,53.6,61],{h:2.8,rise:2.6,wall:J,rc:pu,seen:vu,open:{E:[Y(-1.8,1,.9,1.2,{tag:`part`}),Y(1.8,1,.9,1.2,{tag:`part`})]}}),Cu(e,this,[-186,-180,61,65.4],{h:2.3,rise:1.2,wall:J,rc:fu,skip:`S`,seen:vu})}},bu(`u-s6`,[-201,-195,55,60],2.3,{rc:fu,seen:vu}),bu(`u-dark`,[-105,-98,69,81],2.7,{wall:`#5a4a3f`,wmat:`clap`,corner:!0,ridge:`z`,rise:1.6,rc:fu,open:{E:vl(3,11,1.1,1,1,{tag:`doc`})}}),bu(`u-s7`,[-99.4,-96,81.6,84.6],2,{wall:J,rc:fu}),{id:`u-garage`,box:[-109,-95.4,-18.4,-7],top:4.5,spec:{h:3.7,roof:`flat`,wall:J,rc:fu,seen:yu,open:{E:[gu(-2.7,3.1,2.7,{color:`#3c3a37`,tag:`doc`}),gu(1.3,3.1,2.7,{color:`#3c3a37`,tag:`doc`}),hu(4.4,{tag:`part`})],N:[Y(-3,1.3,1,1,{tag:`part`}),Y(3,1.3,1,1,{tag:`part`})]}}},xu(`u-c1`,[-144,-130.4,-28.6,-23.4],2.5,{rise:1.7,rc:fu,open:{E:[gu(0,2.4,2,{color:`#837c6f`,tag:`part`})]}}),bu(`u-c2`,[-140,-133,-36.6,-32.4],2.2,{rc:pu}),xu(`u-d1`,[-166.6,-160,-33.4,-27],2.5,{rise:1.8,seen:vu}),{id:`u-hip`,box:[-167,-157,-55,-44.4],top:6.4,spec:{h:3.1,roof:`hip`,rise:2.6,wall:J,rc:pu,seen:_u,open:{E:[Y(-3.4,1,.9,1.4),Y(-1.2,1,.9,1.4),hu(1,{tag:`part`}),Y(3.3,1,.9,1.4)],N:[Y(-2,1,.9,1.3,{tag:`part`}),Y(2,1,.9,1.3,{tag:`part`})]}}},xu(`u-f1`,[-188.6,-179,-18,-11.2],3.7,{rise:3,open:{E:[Y(-1.4,1.1,.8,1.3,{tag:`part`}),Y(1.4,1.1,.8,1.3,{tag:`part`}),Y(0,4.2,.8,1.1,{tag:`part`})]}}),xu(`u-g1`,[-163,-155.6,-3,2.6],2.5,{rise:1.9,open:{E:[Y(0,1,.9,1.1,{tag:`part`})]}}),bu(`u-s8`,[-84.6,-75.4,-86.4,-80],2.4,{rise:1.6,rc:mu,sides:{E:{wall:J}},seen:vu,open:{E:[Y(0,1,.9,1,{tag:`part`})]}}),xu(`u-g3`,[-131,-118.4,-83.4,-77],2.5,{rise:1.6,rc:du,wall:`#d8d1c0`,open:{E:[Y(0,1,1,1.1,{tag:`part`})]}}),xu(`u-w5`,[-158,-150.6,-85,-75],2.8,{roof:`flat`,rc:fu,open:{E:vl(4,9,1,.9,1.1,{tag:`part`})}}),bu(`u-rshed`,[7.8,13.6,-44.4,-40.2],2.4,{ridge:`x`,rise:1.6,wall:J,wmat:`clap`,corner:!0,rc:du,seen:{W:`doc`,S:`doc`},open:{W:[gu(.75,2,2,{color:`#3b362f`})]}})];function Cu(e,t,n,r){let[i,a]=wu(t.box),[o,s]=wu(n);e.in(o-i,0,-(s-a),0,()=>bl(e,{...r,w:n[1]-n[0],d:n[3]-n[2]}))}const wu=e=>[(e[0]+e[1])/2,(e[2]+e[3])/2];function Tu(e){let t=this,n=`#a04a3f`,r=`#efe6cf`,i=`#5d5650`,a=`#8f6a5e`,[o,s]=wu(t.box),c={trim:n,cols:1},l=(e,t)=>[Y(e,1.4,.95,1.6,{...c,tag:t}),Y(e,4,.85,1.55,{...c,tag:t})];Cu(e,t,[-38.2,-29,60.4,70],{h:6.1,rise:2.4,deck:1.1,roof:`hip`,over:.7,wall:r,rc:i,base:.7,trim:r,seen:{E:`doc`,S:`doc`,N:`doc`,W:`part`},open:{S:[Y(-2.3,1.35,1.6,1.6,{cols:2,rows:1,fixed:!0,trim:n}),Y(2.3,1.35,1.6,1.6,{cols:2,rows:1,fixed:!0,trim:n}),hu(.1,{trim:n,tag:`guess`,w:1}),Y(-2.3,4,.85,1.55,c),Y(2.3,4,.85,1.55,c)],E:[Y(-2.4,4,.85,1.55,c),Y(2.4,4,.85,1.55,c)],N:[...l(-2.4,`part`),...l(2.4,`part`)],W:[Y(-3,4,.85,1.55,{...c,tag:`part`}),Y(0,4,.85,1.55,{...c,tag:`guess`}),Y(3,4,.85,1.55,{...c,tag:`part`}),Y(-2.4,1.4,.95,1.6,{...c,tag:`guess`}),Y(2.4,1.4,.95,1.6,{...c,tag:`guess`})]},chim:[{x:3,y:7.2,z:.6,h:2.4,s:.68}]}),e.in(-33.6-o,0,-(65.2-s),0,()=>{for(let t of[0,1])e.in(0,6.42,0,t*Math.PI,()=>e.in(0,0,3.05,0,()=>bl(e,{w:1.75,d:2.9,h:1.5,rise:.5,roof:`hip`,over:.32,wall:r,rc:i,base:.02,bc:r,trim:r,skip:`N`,seen:{S:t?`part`:`doc`,E:`doc`,W:`doc`},open:{S:[Y(0,.5,.8,.85,{...c,fixed:!0,rows:1,tag:t?`part`:`doc`})]}})));e.as(`doc`,()=>{let t=8.5,n=1.12;for(let i=0;i<4;i++)e.in(0,0,0,i*Math.PI/2,()=>{e.box(0,t,n,2.4000000000000004,.07,.1,`paint`,r);for(let i of[.1,.27])e.box(0,t+i,n,n*2,.028,.028,`paint`,r);for(let t=1;t<13;t++){let i=-1.12+n*2*t/13;e.box(i,8.57,n,.022,.24,.022,`paint`,r),e.ball(i,8.83,n,.032,`paint`,r,1.3,6)}e.cyl(n,t,n,.05,.018,.62,`paint`,r,8),e.ball(n,9.14,n,.055,`paint`,r,1,8),e.ball(n,8.86,n,.06,`paint`,r,.6,8)})})});let u=.7,d=-(60.4-s),f=-38.2-o,p=-28.4-o,m=-(68.4-s);new V(0,0,1),new V(-1,0,0);let h=t=>e.as(`part`,t),g=t=>e.as(`doc`,t);g(()=>{Tl(e,f-3,p,d,d+3,u),e.box((f-3+p)/2,-1,d+3-.06,p-f+3,1.7-.1,.1,`clap`,a),e.plate([[f-3-.3,3.17,d+3+.3],[p+.3,3.17,d+3+.3],[p+.3,4,d-.02],[f,4,d-.02]],.11,`shingle`,i,void 0,.02),e.box((f-3+p)/2,3.01,d+3-.15,p-f+3,.2,.2,`paint`,r),e.box((f-3+p)/2,3.05,d+3+.29,p-f+3+.6,.13,.035,`paint`,r),e.box((f-3+p)/2,3.1999999999999997,d+3/2,p-f+3,.02,3,`paint`,r),e.box(p-.09,3.01,d+3/2,.18,.2,2.9,`paint`,r)}),h(()=>{Tl(e,f-3,f,m,d,u,!0),e.box(f-3+.06,-1,(m+d+3)/2,.1,1.7-.1,d+3-m,`clap`,a),e.plate([[f-3-.3,3.17,d+3+.3],[f,4,d-.02],[f,4,m-.2],[f-3-.3,3.17,m-.2]],.11,`shingle`,i,void 0,.02),e.box(f-3+.15,3.01,(m+d+3)/2,.2,.2,d+3-m,`paint`,r),e.box(f-3-.29,3.05,(m+d+3)/2,.035,.13,d+3-m+.4,`paint`,r),e.box(f-3/2,3.1999999999999997,(m+d)/2,3,.02,d-m,`paint`,r),e.box(f-3/2,3.01,m+.1,3,.2,.18,`paint`,r),e.plate([[f-3,3.1999999999999997,m],[f,3.1999999999999997,m],[f,3.9499999999999997,m]],.06,`clap`,r,new V(0,0,-1))});let _=(t,n)=>{e.box(t,u,n,.26,2.3499999999999996,.26,`paint`,r,.02),e.box(t,1.5,n,.34,.07,.34,`paint`,r,.02),e.box(t,2.8499999999999996,n,.36,.08,.36,`paint`,r,.02),e.box(t,2.9299999999999997,n,.31,.06,.31,`paint`,r,.02)},v=(t,n,i)=>{e.box((t+n)/2,u,i,n-t,.8,.13,`clap`,r),e.box((t+n)/2,1.5,i,n-t,.06,.24,`paint`,r,.02)};g(()=>{let t=[f-3+.16,f+.7,-1.35,.65,p-.16];t.forEach(e=>_(e,d+3-.16)),v(t[0],t[2],d+3-.16),v(t[3],t[4],d+3-.16),e.in(p-.16,0,d+3/2,Math.PI/2,()=>v(-1.35,3/2,0)),Ol(e,(t[2]+t[3])/2,1.75,d+3,u)}),h(()=>{for(let e=1;e<4;e++)_(f-3+.16,d+3-.16-(d+3-m-.3)*e/3);e.in(f-3+.16,0,0,Math.PI/2,()=>v(-(d+3-.16),-(m+.15),0))}),Cu(e,t,[-29,-26.4,60.4,70],{h:2.95,rise:1.05,roof:`shed`,high:`W`,wall:r,rc:i,base:.7,skip:`W`,trim:r,seen:{E:`doc`,N:`doc`,S:`doc`},open:{E:[Y(-3,1.3,.95,1.3,c),hu(0,{trim:n}),Y(3,1.3,.95,1.3,c)],S:[Y(.1,1.5,1.25,.75,{...c,cols:2,rows:1,fixed:!0})]}})}function Eu(e){let t=`#efeade`;bl(e,{w:13.5,d:15.5,h:4,rise:4.1,roof:`barrel`,ridge:`z`,wall:t,rc:`#b5b4ad`,rmat:`metal`,wmat:`clap`,corner:!1,seen:{E:`doc`,N:`doc`,W:`doc`,S:`doc`},sides:{N:{wall:`#6b655c`},W:{wall:`#77706a`}},open:{E:[Y(-5.2,1.3,.9,1.1),Y(-1.9,1.3,.9,1.1),hu(.5),Y(2.4,1.3,.9,1.1),Y(5.4,1.3,.9,1.1)],W:[Y(-5.6,1.4,1.1,1.5),Y(-2.2,1.4,1.1,1.5),Y(1.4,1.4,1,1.4),Y(4.6,1.4,1.1,1.1)]}}),_l(e,`S`,13.5,15.5,()=>e.in(0,0,.15,0,()=>{hl(e,[[-7,0],[7,0],[7,7.7],[4.4,7.7],[4.4,8.4],[-4,8.4],[-4,7.1],[-7,7.1]],[gu(.5,2.6,3.6,{color:`#6a665e`,light:!0}),Y(-5.9,1.1,.8,1.5),Y(-4.8,1.1,.8,1.5),hu(-3.6,{h:2.2}),Y(3.4,1.3,.7,1.4),Y(5.4,1.3,.7,1.4)],{th:.2,color:t,z:.1,base:.15});for(let[t,n,r]of[[-7,-4,7.1],[-4,4.4,8.4],[4.4,7,7.7]])e.box((t+n)/2,r-.02,-.05,n-t+.14,.07,.5,`paint`,`#d9d4c6`),e.box((t+n)/2,r-.24,.13,n-t,.22,.05,`paint`,`#e6e1d3`);for(let t of[-1,1])e.box(t*6.93,.1,.12,.15,7,.05,`paint`,`#e6e1d3`);e.box(0,4.35,.13,14,.14,.06,`paint`,`#e6e1d3`)}))}const Du=(e,t,n,r,i,a)=>{for(let o=1;o<t.length;o++){let[s,c]=[t[o-1],t[o]];e.plate([[s[0],s[1],r],[c[0],c[1],r],[c[0],c[1]-n,r],[s[0],s[1]-n,r]],i,`paint`,a,new V(0,0,1),.02)}};function Ou(e){let t=this,[n,r]=wu(t.box),i={E:`doc`,N:`doc`,S:`part`},a=`#e4ddcc`,o=`#3b332b`;Cu(e,t,[-82,-66,-15,-8.2],{cut:1,tails:1,h:4.7,rise:2.7,wall:J,rc:`#4a4848`,seen:i,skip:`E`,open:{N:[Y(-4,1.3,.9,1.4,{tag:`part`}),Y(1,1.3,.9,1.4,{tag:`part`}),Y(4.6,1.3,.9,1.4,{tag:`part`})],S:[Y(-6.6,1.3,.9,1.3,{tag:`guess`})],W:[hu(-1.6,{tag:`guess`,light:!1}),Y(1.2,1.3,.9,1.4,{tag:`guess`}),Y(0,4.4,.9,1.2,{tag:`guess`})]},chim:[{x:5.4,y:5.9,z:1.7,h:1.9,s:.52}]}),Cu(e,t,[-77.5,-66,-21.6,-15],{cut:1,h:3.4,rise:.5,roof:`shed`,high:`N`,wall:J,rc:`#5b5a5c`,seen:{S:`part`},skip:`NE`,open:{S:[Y(-2.5,1.2,1,1.3,{tag:`part`}),Y(2.5,1.2,1,1.3,{tag:`part`})],W:[hu(0,{tag:`guess`,light:!1})]}});for(let t of[-77.5,-71.6])e.in(t-n,5,-(-13.2-r),0,()=>bl(e,{w:2.8,d:2.6,h:1.25,rise:.55,roof:`shed`,high:`N`,wall:J,rc:`#4a4848`,base:.02,bc:J,skip:`N`,over:.6,roofTag:`part`,seen:{S:`part`,E:`doc`,W:`part`},open:{S:[Y(0,.35,1.3,.75,{cols:2,rows:1,fixed:!0})]}}));e.in(-66-n,0,-(-15-r),Math.PI/2,()=>{let t=.55,n=[[0,5.95],[1.55,5.9],[3.5,7.75],[5.3,5.9],[6.8,5.85]],r=[[-6.7,4.2],[-4.95,4.15],[-3.3,4.95],[-1.65,4.15],[0,4.1]],i=e=>[...e].reverse();Tl(e,-6.9,7.1,.05,2.1,t),e.box(.1,.02,2.32,14,.27,.42,`wood`,`#94897a`),e.box(.1,-2.5,1.1,13.8,2.6,2.1,`board`,`#7f7564`),hl(e,[[0,0],[6.8,0],...i(n)],[Y(1.65,1.17,1.65,1.55,{cols:3,rows:3,clear:!0,shop:!0}),Y(1.65,2.8,1.65,.42,{cols:3,rows:1,fixed:!0,sill:!1}),hu(3.4,{y:t,w:1.45,h:2.67,transom:.5,dbl:!0,color:o,steps:!1}),Y(5.1,1.17,1.6,1.55,{cols:3,rows:3,clear:!0,shop:!0}),Y(5.1,2.8,1.6,.42,{cols:3,rows:1,fixed:!0,sill:!1}),Y(2.15,4.35,.66,1.28,{cols:1}),Y(4.75,4.35,.66,1.28,{cols:1})],{th:.22,color:J,trim:a,base:t,z:.08}),hl(e,[[-6.7,0],[.04,0],...i(r.map(([e,t])=>[e||.04,t]))],[Y(-5.1,1.4700000000000002,1.45,1.62,{cols:3,rows:3,clear:!0,shop:!0}),hu(-3.4,{y:t,w:1.65,h:2.32,dbl:!0,color:o,steps:!1,cols:1}),Y(-1.65,1.4700000000000002,1.4,1.62,{cols:3,rows:3,clear:!0,shop:!0})],{th:.2,color:J,trim:a,base:t,z:.03}),Du(e,n.map(([e,t])=>[e,t+.14]),.27,.2,.5,`#4a4744`),Du(e,r.map(([e,t])=>[e,t+.07]),.1,.12,.4,a),Du(e,r.map(([e,t])=>[e,t-.03]),.14,.06,.05,a);for(let n of[.06,6.73])e.box(n,t,.1,.13,5.25,.05,`paint`,a);e.box(-6.63,t,.05,.13,3.5,.05,`paint`,a),e.box(3.4,3.4800000000000004,.12,6.8,.12,.08,`paint`,a),e.box(-3.35,3.2700000000000005,.07,6.7,.11,.08,`paint`,a),e.box(-3.35,t,.05,6.7,.16,.05,`paint`,a),e.box(3.4,t,.1,6.8,.16,.05,`paint`,a);for(let t of[1.65,5.1])e.box(t,.75,.1,1.5,.28,.02,`paint`,t>3?`#4b4943`:J);e.as(`part`,()=>{e.box(3.55,3.62,.16,4.75,.64,.08,`paint`,`#58201b`),e.sign(3.55,3.62,4.75,.64,`redwhite`,.21);for(let t of[1.3,5.8])e.box(t,3.6,.13,.06,.7,.1,`metal`,`#4b4943`);e.sign(3.45,4.52,1.5,1.24,`seventysix`,.093),e.sign(3.45,4.31,1.7,.19,`jamagnan`,.093);for(let t of[1,6.05])e.in(t,5,.1,0,()=>{let t=new Co(.36,.36,.03,24);t.rotateX(Math.PI/2),e.add(t,`paint`,`#4f2a26`)}),e.sign(t,4.65,.7,.7,`round`,.122);for(let t of[.38,6.42])e.box(t,2.1,.1,.6,.9,.02,`metal`,`#4b4943`),e.sign(t,2.1100000000000003,.57,.87,`owl`,.118)}),e.in(1.75,0,3.4,0,()=>kl(e,`#d8d2c2`)),e.as(`doc`,()=>{Al(e,.95,3.45),Al(e,.55,2.95,`#cfc8b8`)}),e.as(`guess`,()=>e.in(0,t,.16,0,()=>{el(e,-.55,.28,2,2),Qc(e,-6.1,.5,2,3)}))})}function ku(e){let t=this,[n,r]=wu(t.box),i=`#e6e0d1`;Cu(e,t,[-77,-61.4,128.6,140],{cut:1,h:6,rise:1.9,wall:J,rc:`#7a7671`,seen:{S:`part`},skip:`E`,open:{S:[Y(-3,4,.9,1.3,{tag:`part`}),Y(1,4,.9,1.3,{tag:`part`})],N:[Y(-3,4,.9,1.3),Y(3,4,.9,1.3),Y(-3,1.2,.9,1.2),Y(3,1.2,.9,1.2)],W:[Y(-2.5,4,.9,1.3),Y(2.5,4,.9,1.3),hu(0,{light:!1})]},chim:[{x:-3,y:6.6,z:-1,h:2.3,tag:`guess`}]}),Cu(e,t,[-72,-61.2,122.4,128.6],{cut:1,h:3.4,rise:.5,roof:`shed`,high:`W`,wall:J,rc:`#8a8780`,seen:{E:`doc`,S:`part`},skip:`NE`}),e.in(-61.2-n,0,-(125.4-r),Math.PI/2,()=>e.as(`doc`,()=>{hl(e,[[-3.2,0],[2.95,0],[2.95,4.05],[-3.2,3.95]],[Y(1.55,1.75,1.05,.8,{cols:4,rows:3})],{color:J,trim:i,z:.02}),Du(e,[[-3.25,4.03],[2.95,4.13]],.12,.08,.4,i),e.box(-3.13,.1,.05,.13,3.8,.05,`paint`,i)})),Cu(e,t,[-70,-64,125.4,128.7],{h:5.2,rise:.7,roof:`shed`,high:`N`,wall:J,rc:`#7a7671`,base:3.4,bc:J,skip:`N`,seen:{E:`doc`,S:`part`,W:`guess`},open:{E:[Y(0,4.1,.8,.85,{tag:`part`,cols:1})]}}),e.in(-61.2-n,0,-(134.3-r),Math.PI/2,()=>{let t=[[-6,7.3],[-2.75,7.3],[0,8.15],[3.1,7.3],[6,7.3]];hl(e,[[-6,0],[6,0],...[...t].reverse()],[Y(-3.1,3.85,.82,1.35,{cols:1,rows:2}),Y(2.85,3.85,.82,1.35,{cols:1,rows:2}),Y(-2.95,1,1.05,1.65,{cols:2,rows:3}),hu(-1.6,{y:.16,w:1.15,h:2.5,transom:.4,color:`#6b6256`,cols:2,rows:2}),gu(3.4,3,2.75,{color:`#4b4a46`})],{th:.25,color:J,trim:i,base:.1,z:.08}),Du(e,t.map(([e,t])=>[e+Math.sign(e)*.06,t+.08]),.13,.2,.5,i),Du(e,t.map(([e,t])=>[e,t-.05]),.18,.115,.05,i);for(let t of[-1,1])e.box(t*5.92,.1,.1,.15,7.1,.05,`paint`,i);e.box(0,.08,.11,12,.14,.06,`paint`,i),e.box(-.4,-.6,.75,5.6,.76,1.4,`cement`,`#a9a396`),e.as(`part`,()=>e.sign(.35,3,7.2,3.21,`gobeil`,.092)),e.box(-1.6,-.4,3.3,3.4,.55,1.1,`cement`,`#aaa497`);for(let t of[-2.6,-.6])e.in(t,.14,3.3,0,()=>kl(e,`#b8b2a2`));e.as(`part`,()=>{for(let[t,n]of[[-4.6,.9],[-5.2,1.2],[-4.9,1.75]])Al(e,t,n,`#5d5850`)}),e.as(`guess`,()=>{tl(e,1.35,.42),tl(e,1.18,.62,.3),el(e,-4.4,.35,2,2)})})}function Au(e){let t=this,n=`#b3aa97`,r=`#c9c0ac`,i=`#6f675b`,[a,o]=wu(t.box),s={E:`part`,N:`part`,S:`part`,W:`guess`},c={trim:r};Cu(e,t,[-84,-74,-44.6,-38],{h:3.8,rise:3,over:.35,wall:n,trim:r,rc:i,seen:s,open:{E:[Y(-.505,4,.8,1.5,{...c,cols:1}),Y(.505,4,.8,1.5,{...c,cols:1})],N:[Y(2.6,1.1,.9,1.5,c),hu(-2.4,{...c,light:!1})],S:[],W:[Y(0,4,.8,1.3,c)]},chim:[{x:-4.2,y:5.8,z:0,h:1.9,s:.55,tag:`part`}]}),Cu(e,t,[-81.4,-73.2,-49.2,-44.6],{h:3.5,roof:`flat`,wall:n,trim:r,rc:`#5b5a58`,skip:`N`,seen:s,open:{E:[hu(-1.2,{...c,tag:`part`}),Y(.9,.9,1.5,1.6,{...c,cols:2,rows:2,fixed:!0,tag:`part`})],S:[Y(0,1.1,.9,1.4,c)]}}),Cu(e,t,[-74,-72.1,-44.2,-41.4],{h:2.5,rise:.75,roof:`shed`,high:`W`,wall:n,trim:r,rc:i,skip:`W`,seen:s,open:{E:vl(3,2.6,.85,.72,1.45,{...c,cols:1}),N:[Y(0,.85,.8,1.45,{...c,cols:1})]}}),e.as(`part`,()=>{e.in(-74-a,0,-(-40-o),Math.PI/2,()=>{dl(e,0,.5,.95,2.05,{trim:r,color:`#54483c`});for(let t of[-1,1])wl(e,t*.8,1.2,0,2.75,r,.11),e.plate([[0,3.5,0],[0,3.5,1.5],[t*1.1,2.75,1.5],[t*1.1,2.75,0]],.08,`shingle`,i);e.shape(Mc([[-.95,2.75],[.95,2.75],[0,3.4]]),1.34,.05,`clap`,n),e.box(0,2.66,1.36,1.9,.1,.08,`paint`,r)}),e.in(-79.6-a,0,-(-38-o),Math.PI,()=>Dl(e,-2.2,2.2,1.7,2.5,{posts:4,floor:.35,rc:i,trim:r,drop:.5,gap:[-.7,.7],rail:r}))}),Cu(e,t,[-87.6,-84,-44,-37.4],{h:2.1,rise:1.5,roof:`shed`,high:`E`,wall:n,trim:r,rc:i,skip:`E`,seen:{N:`part`,W:`guess`,S:`guess`},open:{N:[Y(-.6,.9,.7,1.3,{...c,tag:`part`})]}})}function ju(e){let t=this,n=`#3f6b52`,r=`#f1ede2`;Cu(e,t,[-114.5,-104.5,58.6,66.5],{h:3.3,rise:4.3,over:.35,wall:J,rc:`#45464a`,base:.55,seen:{E:`doc`,S:`doc`,N:`doc`,W:`part`},open:{S:[Y(-3.4,1.15,1.1,1.65,{cols:2,rows:2,fixed:!0}),hu(-1.1,{color:`#4c3d31`,cols:2,rows:3}),Y(1,1.15,1.1,1.65,{cols:2,rows:2,fixed:!0}),Y(3.6,1.15,1.1,1.65,{cols:2,rows:2,fixed:!0})],E:[Y(-1.6,1.1,.9,1.5),Y(1.8,1.1,.9,1.5),Y(0,4.4,.9,1.4)],W:[Y(-1.8,1.1,.9,1.5),Y(1.8,1.1,.9,1.5),Y(0,4.4,.9,1.4)],N:[Y(-2.5,1.1,.9,1.3,{tag:`part`}),Y(2.5,1.1,.9,1.3,{tag:`part`})]},chim:[{x:1.5,y:6.6,z:-.6,h:1.9,s:.5,tag:`guess`}]});let[i,a]=wu(t.box);e.in(-109.5-i,0,-(58.6-a),0,()=>Dl(e,-5.2,5.2,2.4,3,{posts:5,floor:.55,rc:`#45464a`,trim:r,rail:n,gap:[-1.7,-.4],drop:.55})),e.in(-109.5-i,3.7,-(60.3-a),0,()=>{bl(e,{w:2.5,d:3.4,h:2.5,rise:.6,roof:`shed`,high:`N`,wall:J,rc:`#45464a`,base:.02,bc:J,skip:`N`,seen:{S:`doc`,E:`doc`,W:`doc`},open:{S:[hu(0,{y:.25,w:.85,h:1.85})]}}),Tl(e,-1.55,1.55,1.55,3.1,.02);for(let t of[-1.5,1.5])e.box(t,-.3,3,.13,1.3,.13,`paint`,r),e.ball(t,1.05,3,.08,`paint`,r,1,8),e.in(t,0,2.35,Math.PI/2,()=>El(e,-.65,.65,0,.02,n));El(e,-1.45,1.45,3,.02,n)})}function Mu(e){let t=this,[n,r]=wu(t.box),i=(t,i,a)=>e.in(t-n,0,-(i-r),0,a),a={rows:3,cols:2,clear:!0,fixed:!0};Cu(e,t,[-209.6,-198.2,-4.3,4.2],{h:2.95,rise:4.45,over:.3,roof:`hip`,wall:J,rc:fu,base:.45,seen:{E:`doc`,N:`part`},open:{E:vl(6,6.75,.88,.8,1.62,{...a,tag:`doc`}),S:vl(3,8,.95,.9,1.55,{...a,tag:`guess`}),W:[],N:[]},chim:[{x:.2,y:6.6,z:0,h:1.4,s:.5,tag:`guess`}]}),i(-203.9,-.05,()=>nl(e,11.4,8.5,.5,2.82)),Cu(e,t,[-214.5,-207,4.2,13.1],{h:2.6,rise:1.15,ridge:`z`,over:.25,wall:J,rc:fu,base:.4,skip:`S`,roofTag:`part`,seen:{E:`doc`,N:`part`},open:{E:[hu(-1.9,{y:.42,w:1,h:2,tag:`guess`,light:!1,color:`#5d5143`}),Y(1.8,1,.8,1.25,{tag:`guess`,curtain:!1})],N:[Y(0,1,.8,1.25,{tag:`guess`,curtain:!1})],W:vl(2,7,1,.8,1.25,{curtain:!1})}}),i(-205.75,14.1,()=>e.as(`part`,()=>{let t=2.3,n=`#e9e3d4`,r=`#8e8577`;for(let i=0;i<4;i++)e.in(0,0,0,i*Math.PI/2,()=>{e.in(0,0,t/2,0,()=>{hl(e,[[-2.3/2,.1],[t/2,.1],[t/2,6.3],[-2.3/2,6.3]],i===1?[Y(0,2.3,.5,.8,{cols:1,trim:r,curtain:!1}),Y(0,4.3,.5,.8,{cols:1,trim:r,curtain:!1})]:[],{color:r,base:.1,th:.12});for(let n of[-1,1])e.box(n*(t/2-.06),.1,.015,.13,6.2,.05,`paint`,r)}),e.box(0,6.28,1.23,2.7199999999999998,.12,.3,`paint`,n),e.box(0,6.4,t/2-.06,2.1999999999999997,.34,.06,`clap`,n),e.box(0,7.36,t/2-.04,2.36,.16,.1,`paint`,n);for(let r of[-1,1])e.box(r*(t/2-.1),6.4,t/2-.1,.2,1.05,.2,`paint`,n);e.plate([[-2.3/2-.28,7.48,1.43],[1.43,7.48,1.43],[0,8.85,0]],.08,`shingle`,fu,new V(0,.5,1)),e.box(0,7.4,1.3499999999999999,2.8,.09,.16,`paint`,n)});e.box(0,6.3,0,t,.06,t,`plank`,`#7f7564`),e.cyl(0,7.25,0,.04,.04,.16,`metal`,`#4b4943`,8),qc(e,0,0,[[.36,6.66],[.33,6.72],[.25,6.86],[.21,7.08],[.12,7.2],[.03,7.23]],18,`metal`,`#8b7a4a`),e.box(0,7.3,0,2.0999999999999996,.1,.12,`plank`,`#7d705c`)})),e.as(`guess`,()=>{i(-196,-9.5,()=>{e.cyl(0,-.6,0,.065,.035,8.2,`paint`,`#e6e1d3`,10),e.ball(0,7.65,0,.08,`metal`,`#b7a26a`),e.cyl(.07,.8,0,.006,.006,6.7,`paint`,`#8f8d86`,4)})})}function Nu(e,t){let[n,r]=wu(t.box),i=`#e4ddcc`;e.in(-70-n,0,-(60.8-r),0,()=>{let t=.46,n=-1.9,r=5.35,a=6.35,o=.32,s={base:o,color:J,trim:i};e.as(`guess`,()=>hl(e,[[-6,.35],[n,.35],[n,3.5],[-6,3.5]],[Y(-4.2,1.1,1,1.4,{tag:`guess`})],{...s,base:.35})),e.as(`guess`,()=>{e.box(-7.9/2,.32,.035,4.1,.1,.07,`paint`,i),e.box(-5.95,.35,.012,.13,3.15,.05,`paint`,i),e.box(-4,-3,-.12,4.1,3.35,.3,`cement`,`#a7a298`)}),e.as(`part`,()=>{hl(e,[[n,0],[6,0],[6,3.45],[5.6499999999999995,3.45],[r,3.75],[r,a],[n,a]],[Y(3.95,.94,1.95,2.15,{cols:3,rows:4,clear:!0,shop:!0}),hu(1.65,{y:o,w:1.1,h:2.55,transom:.42,color:`#4c4338`,steps:!1}),Y(-.55,1.17,1.15,1.75,{cols:2,rows:2,tag:`guess`})],{...s,th:.2,z:t});for(let[t,n,r]of[[-1.7999999999999998,0,a],[5.25,3.75,2.5999999999999996]])e.box(t,n,.26/2,.18,r,.66,`clap`,J);e.box(5.92,0,t/2-.1,.16,3.45,.56,`clap`,J),e.box(3.4499999999999997/2,a,.36,7.45,.1,.42,`paint`,i),e.box(3.4499999999999997/2,6.1499999999999995,.48000000000000004,7.25,.2,.05,`paint`,i);for(let t of[-1.8299999999999998,5.279999999999999])e.box(t,t>0?3.8:o,.47200000000000003,.14,a-(t>0?4:.5),.05,`paint`,i);e.box(5.93,o,.47200000000000003,.13,3.1,.05,`paint`,i),e.box(4.1/2,o,.49,7.9,.16,.06,`paint`,i),e.sign(2.5,4.2,5.2,1.8,`mmagnan`,.47400000000000003),e.in(0,0,.56,0,()=>{Tl(e,-2,6.1,0,1.75,o),e.box(4.1/2,-1.2,.85,7.9,1.32,1.6,`board`,`#7f7564`),e.box(4.1/2,.02,1.92,8,.13,.34,`wood`,`#94897a`),e.in(0,o,0,0,()=>{Qc(e,5.25,.5,2,5),el(e,3.05,.3,3,3,{w:.48,h:.27,d:.34})})})}),e.as(`guess`,()=>e.in(0,o,.56,0,()=>{Al(e,-.5,.4,`#8a7a5f`),e.box(-1.35,.38,.42,1,.045,.34,`plank`,`#94897a`);for(let t of[-1,1])e.box(-1.35+t*.38,0,.42,.06,.38,.3,`plank`,`#7f7564`)}))})}function Pu(e){let t=this,n=`#434449`;Cu(e,t,[-29,-9,-53,-46],{h:4,rise:3.6,wall:J,rc:n,base:.7,seen:{W:`doc`,S:`doc`},open:{W:[Y(-1.6,1.3,.7,1.7),Y(-.6,1.3,1,1.7),Y(.6,1.3,.7,1.7),Y(-.55,4.5,.55,1.3),Y(.35,4.5,.55,1.3)],S:[Y(-7.8,1.3,.6,1.7)],N:[Y(-5,1.3,.9,1.4),hu(0,{y:.7}),Y(5,1.3,.9,1.4)],E:[Y(0,1.3,.9,1.4)]},chim:[{x:1,y:6,z:-.8,h:3,tag:`guess`}]}),Cu(e,t,[-24.6,-11.4,-54.4,-49],{h:4,rise:5,ridge:`z`,wall:J,rc:n,base:.7,skip:`N`,seen:{W:`doc`,S:`doc`,E:`guess`},open:{S:[Y(-4.6,1.3,.95,1.6),Y(-1.4,1.3,.95,1.6),Y(2,1.3,.95,1.6),Y(4.6,1.3,.95,1.6),Y(-.95,5,.65,1.4),Y(0,5,.65,1.4),Y(.95,5,.65,1.4)]}});let[r,i]=wu(t.box);e.in(-29-r,0,-(-48.5-i),-Math.PI/2,()=>Dl(e,-2.4,2.4,2.7,3,{posts:3,floor:.6,rc:n,gap:[-.6,.6]}))}function Fu(e){e.as(`guess`,()=>{let t=`#ece6d8`,n=`#a9a08d`,r=1.25,i=2*r*Math.tan(Math.PI/6),a=2.35;e.cyl(0,-1,0,1.42,1.42,1.16,`cement`,`#a7a298`,6);for(let o=0;o<6;o++)e.in(Math.sin(o*Math.PI/3+.5)*r,0,Math.cos(o*Math.PI/3+.5)*r,o*Math.PI/3+.5,()=>{hl(e,[[-i/2,.15],[i/2,.15],[i/2,a],[-i/2,a]],o===0?[hu(0,{y:.15,w:.78,h:1.95,color:`#3a342d`,light:!1,steps:!1,trim:n})]:o%2?[Y(0,1.05,.62,.95,{cols:1,rows:2,trim:n})]:[],{th:.1,color:t,base:.15});for(let t of[-1,1])e.box(t*(i/2-.04),.15,.02,.1,2.2,.05,`paint`,n);e.box(0,2.25,.22,i+.3,.12,.5,`paint`,t);let r=1.67*Math.tan(Math.PI/6);e.plate([[-r,a,.41999999999999993],[r,a,.41999999999999993],[0,3.4000000000000004,-1.25]],.08,`shingle`,`#6f675b`,void 0,.04),e.box(0,2.2600000000000002,.41999999999999993,2*r,.13,.03,`paint`,t)});e.cyl(0,3.3,0,.05,.05,.5,`metal`,`#555`,8),e.in(2.05,0,1.2,0,()=>kl(e,`#4d4c49`)),Al(e,.1,1.95,`#d5cfc0`)})}function Iu(e){e.as(`guess`,()=>{e.cyl(0,-.6,0,1.15,1.15,1,`board`,`#9a907d`,12),e.box(0,.4,0,2.5,.1,2.3,`wood`,`#a39a86`),e.cyl(0,.5,0,.12,.1,1.1,`metal`,`#4b4c4a`,8),e.box(.35,1.5,0,.9,.07,.07,`metal`,`#4b4c4a`),e.box(-.25,1.25,0,.4,.07,.07,`metal`,`#4b4c4a`),e.cyl(0,1.6,0,.03,.03,.8,`metal`,`#4b4c4a`,6)})}function Lu(e){let t=10.6,n=`#8a8d8c`,r=(t,r)=>{let i=new V(...t),a=new V(...r).sub(i),o=new wn(.11,a.length(),.11);o.translate(0,a.length()/2,0),o.applyQuaternion(new Ee().setFromUnitVectors(new V(0,1,0),a.normalize())),o.translate(...t),e.add(o,`metal`,n)},i=e=>1.35-1.2*e/t,a=[[1,1],[1,-1],[-1,-1],[-1,1]];a.forEach(([e,n],o)=>{r([e*1.4,-.5,n*1.4],[e*.15,t,n*.15]);let s=a[(o+1)%4];for(let t=0;t<8.6;t+=2.4){let a=i(t),o=i(t+2.4);r([e*a,t,n*a],[s[0]*o,t+2.4,s[1]*o]),r([e*o,t+2.4,n*o],[s[0]*o,t+2.4,s[1]*o])}}),e.in(0,11.1,0,.6,()=>{e.box(0,-.12,-.4,.16,.2,1.6,`metal`,n),e.box(0,-.5,-1.9,.06,1,1.4,`metal`,`#b9b9b2`);for(let t=0;t<14;t++){let n=t/14*Math.PI*2,r=new wn(.3,1.15,.04);r.rotateY(.5),r.translate(0,.85,.5),r.rotateZ(n),e.add(r,`metal`,`#b9b9b2`)}})}const X={x0:-246,x1:124,y0:-116,y1:152},Ru=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))),n*n*(3-2*n));let zu,Bu=[];const Vu=(e,t)=>{let n=Math.min(zu.nx-1.001,Math.max(0,(e-zu.x0)/zu.step)),r=Math.min(zu.ny-1.001,Math.max(0,(t-zu.y0)/zu.step)),i=n|0,a=r|0,o=n-i,s=r-a,c=zu.h,l=zu.nx;return(c[a*l+i]*(1-o)+c[a*l+i+1]*o)*(1-s)+(c[(a+1)*l+i]*(1-o)+c[(a+1)*l+i+1]*o)*s};function Hu(e){zu=e;for(let e of Su){let[t,n]=wu(e.box);e.z=e.id===`church`?0:Vu(t,n),Bu.push([e.box,e.z,e.flat||3])}}function Uu(e,t){let n=Vu(e,t);for(let[r,i,a]of Bu){let o=Math.max(r[0]-e,0,e-r[1]),s=Math.max(r[2]-t,0,t-r[3]);o<a&&s<a&&(n+=(i-n)*(1-Ru(.4,a,Math.hypot(o,s))))}return n}const Wu=[{p:[[130,44],[60,43.5],[14,43.5],[-30,45],[-60,45],[-95,43],[-155,39.5],[-250,36]],w:9.5},{p:[[-54,160],[-55,95],[-56,45],[-57,10],[-59,-28],[-60,-70],[-61,-120]],w:9},{p:[[-160,38],[-159,5],[-150,-22],[-150,-60],[-151,-120]],w:5.5,soft:1},{p:[[-60,-26],[-90,-30],[-118,-40],[-150,-42]],w:5.5,soft:1},{p:[[-17,50],[-12,63],[-4,76],[7,88],[19,98.5],[40,101.5],[47,104],[59,108],[71,112],[90,124]],w:3.4,soft:1},{p:[[73,46],[73,61]],w:12,soft:1},{p:[[-60,128],[-55,132]],w:13,soft:1},{p:[[-62,-14],[-58,-14]],w:15,soft:1},{p:[[-95,-12],[-86,-16],[-84,-26],[-70,-28]],w:5,soft:1},{p:[[-67,53],[-78,53]],w:6,soft:1},{p:[[-55,0],[-30,0]],w:3.6,soft:1},{p:[[-55,-30],[-40,-34],[-33,-48]],w:3,soft:1},{p:[[2.4,-16.5],[1.8,-23],[1.2,-32]],w:1.4,soft:1},{p:[[7.6,-43.4],[1.5,-42.7]],w:1.4,soft:1}],Gu=[[-92,-70,74,90],[-140,-122,60,84],[-100,-66,-74,-56],[-176,-164,66,90]],Ku=[[-46,160],[-30,118],[28,113],[48,106],[86,124],[130,150],[130,160]],qu=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++)n[i][1]>t!=n[a][1]>t&&e<(n[a][0]-n[i][0])*(t-n[i][1])/(n[a][1]-n[i][1])+n[i][0]&&(r=!r);return r},Ju=(()=>{let e=/* @__PURE__ */ new Float32Array(65536),t=Ec(61),n=.5;for(let r of[4,8,16,32,64]){let i=Array.from({length:r*r},t);for(let t=0;t<256;t++)for(let a=0;a<256;a++){let o=a/256*r,s=t/256*r,c=o|0,l=s|0,u=Ru(0,1,o-c),d=Ru(0,1,s-l),f=(e,t)=>i[t%r*r+e%r];e[t*256+a]+=n*((f(c,l)*(1-u)+f(c+1,l)*u)*(1-d)+(f(c,l+1)*(1-u)+f(c+1,l+1)*u)*d)}n*=.55}let r=9,i=0;for(let t of e)r=Math.min(r,t),i=Math.max(i,t);return e.map(e=>(e-r)/(i-r))})(),Yu=(e,t,n)=>{let r=e=>(Math.floor(e/n*256)%256+256)%256;return Ju[r(t)*256+r(e)]},Xu=[1.16,1,.84],Zu=[.7,.82,.74];function Qu(e,t){if(ad(e,t,.1)||od(e,t,.2))return 0;for(let n of Gu)if(e>n[0]&&e<n[1]&&t>n[2]&&t<n[3])return Math.abs((t-n[2]-.8+.75)%1.5-.75)<.28?.34:0;if(qu(e,t,Ku))return .36;let n=Yu(e,t,37);if(od(e,t,.8))return .24;if(e>24&&e<89&&t>-20&&t<31)return .12+n*.06;if(ad(e,t,1.7)){let n=Yu(e,t,6.3);return ad(e,t,.7)?n>.5?.07+n*.1:0:.12+n*.22}return e>-52&&e<26&&t>-56&&t<34?.13+n*.1:.14+n*.2}let $u;function ed(e,t,n){let r=(Math.min($u.height-1,(X.y1-t)*9|0)*$u.width+Math.min($u.width-1,(e-X.x0)*9|0))*4,i=$u.data,a=Ru(.2,.8,Yu(e,-t,83)*.6+Yu(e,-t,21)*.4);n.setRGB(i[r]/255,i[r+1]/255,i[r+2]/255,b),n.r>n.g&&n.setRGB(.2,.25,.075),n.r*=Zu[0]+(Xu[0]-Zu[0])*a,n.g*=Zu[1]+(Xu[1]-Zu[1])*a,n.b*=Zu[2]+(Xu[2]-Zu[2])*a}const td=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=Math.min(1,Math.max(0,((e-n[0])*i+(t-n[1])*a)/(i*i+a*a))),s=e-n[0]-o*i,c=t-n[1]-o*a;return Math.sqrt(s*s+c*c)},nd=/* @__PURE__ */ new Map,rd={roads:[],builds:[]},id=(e,t)=>{let n=Math.floor(e/8),r=Math.floor(t/8),i=n*4096+r,a=nd.get(i);if(a)return a;let o=(n+.5)*8,s=(r+.5)*8,c=8.1576;a={roads:[],builds:[]};for(let e of Wu)for(let t=1;t<e.p.length;t++)td(o,s,e.p[t-1],e.p[t])<e.w/2+c&&a.roads.push([e.p[t-1],e.p[t],e.w/2]);for(let e of Su)o>e.box[0]-c&&o<e.box[1]+c&&s>e.box[2]-c&&s<e.box[3]+c&&a.builds.push(e);return!a.roads.length&&!a.builds.length&&(a=rd),nd.set(i,a),a};function ad(e,t,n=.4){for(let[r,i,a]of id(e,t).roads)if(td(e,t,r,i)<a+n)return!0;return!1}function od(e,t,n=0){for(let r of id(e,t).builds)if(e>r.box[0]-n&&e<r.box[1]+n&&t>r.box[2]-n&&t<r.box[3]+n)return r;return null}function sd(){let e=(X.x1-X.x0)*9,t=(X.y1-X.y0)*9,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=Ec(26);r.setTransform(9,0,0,-9,-X.x0*9,X.y1*9),r.lineCap=r.lineJoin=`round`;let a=(e,t)=>{r.fillStyle=t,r.beginPath(),e.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e)),r.closePath(),r.fill()},o=(e,t,n,a,o=[X.x0,X.x1,X.y0,X.y1],s=.16)=>{for(let c=0;c<e;c++)r.globalAlpha=s*(.4+i()),r.fillStyle=t[i()*t.length|0],r.beginPath(),r.ellipse(o[0]+i()*(o[1]-o[0]),o[2]+i()*(o[3]-o[2]),n+i()*a,(n+i()*a)*.6,i()*3,0,7),r.fill();r.globalAlpha=1};r.fillStyle=`#7d8b4c`,r.fillRect(X.x0,X.y0,400,300),o(1500,[`#8e9a58`,`#6c7c40`,`#9aa062`,`#74834a`,`#a39d63`],2,9,void 0,.05),a(Ku,`#62753d`),r.globalAlpha=.35,r.lineWidth=.35;for(let e=0;e<90;e++)r.strokeStyle=e%2?`#74864a`:`#546634`,r.beginPath(),r.moveTo(-46,112+e*.8),r.lineTo(130,118+e*.8+6),r.stroke();r.globalAlpha=1,a([[-13,52],[60,50],[60,98],[30,99],[8,86],[-3,74]],`#839150`),o(260,[`#98a05e`,`#75864a`,`#a7a46b`],1,4,[-8,60,54,98],.06),a([[-60,6.5],[-60,36],[-104,36],[-104,6.5]],`#76884a`);for(let e of Gu){r.fillStyle=`#79684c`,r.globalAlpha=.75,r.fillRect(e[0],e[2],e[1]-e[0],e[3]-e[2]),r.globalAlpha=.8,r.lineWidth=.55;for(let t=e[2]+.8;t<e[3];t+=1.5)r.strokeStyle=i()>.4?`#5f7438`:`#6a7f40`,r.beginPath(),r.moveTo(e[0]+.6,t),r.lineTo(e[1]-.6,t),r.stroke();r.globalAlpha=1}r.fillStyle=`#8b9b57`,r.fillRect(24,-20,65,53),o(150,[`#9aa964`,`#7c8d4a`],.8,3,[25,88,-19,32],.07),r.strokeStyle=`#c9c0a6`,r.lineWidth=2,r.beginPath(),r.moveTo(11,12.4),r.lineTo(42,13.6),r.stroke();for(let e of[[-112,-62,-8,4],[-124,-112,10,26],[-120,-84,90,118],[62,84,52,62],[-128,-100,-64,-50],[-72,-58,116,142]]){for(let t=0;t<90;t++)r.globalAlpha=.13,r.fillStyle=i()>.5?`#a99a78`:`#b8aa88`,r.beginPath(),r.ellipse(e[0]+i()*(e[1]-e[0]),e[2]+i()*(e[3]-e[2]),1.5+i()*4,1+i()*2.5,i()*3,0,7),r.fill();r.globalAlpha=1}let s=(e,t,n,i=0,a=1,o)=>{r.globalAlpha=a,r.strokeStyle=n,r.lineWidth=t,r.setLineDash(o||[]),r.beginPath(),e.forEach((t,n)=>{let a=e[Math.min(e.length-1,n+1)],o=e[Math.max(0,n-1)],s=Math.hypot(a[0]-o[0],a[1]-o[1]),c=t[0]-(a[1]-o[1])/s*i,l=t[1]+(a[0]-o[0])/s*i;n?r.lineTo(c,l):r.moveTo(c,l)}),r.stroke(),r.setLineDash([]),r.globalAlpha=1};for(let e of Wu)if(!e.soft){s(e.p,e.w+5,`#6c7b42`,0,.7);for(let[t,n]of[[2.8,.25],[1.9,.3],[1,.4]])s(e.p,e.w+t,`#a09768`,0,n)}for(let e of Wu)s(e.p,e.w+.9,`#a59a77`,0,.6),s(e.p,e.w,e.soft?`#b3a684`:`#bcb092`,0,e.soft?.8:1);for(let e of Wu)if(e.w<11&&e.w>2){let t=e.soft?[-.8,.8]:[-3,-1.35,1.35,3];for(let n of t)for(let t of[1.5,1.1,.75,.45])s(e.p,t*(e.soft?.7:1),`#8d8060`,n,.11);if(e.soft)for(let t of[.9,.6,.35])s(e.p,t,`#7f8a52`,0,.22);else for(let t of[-2.2,0,2.2])for(let n of[.8,.5,.25])s(e.p,n,`#d3caaf`,t,.14)}for(let e of Wu)for(let t=1;t<e.p.length;t++){let[n,a]=[e.p[t-1],e.p[t]],o=Math.hypot(a[0]-n[0],a[1]-n[1])*e.w*.5|0;for(let t=0;t<o;t++){let t=i(),o=(i()-.5)*e.w;r.globalAlpha=.2,r.fillStyle=i()>.5?`#857a5d`:`#d6ccb2`,r.fillRect(n[0]+(a[0]-n[0])*t+o*.7,n[1]+(a[1]-n[1])*t+o,.15+i()*.35,.12+i()*.2)}}r.globalAlpha=1;for(let e of Su)if(e.id!==`grotto`&&e.id!==`u-windmill`)for(let t=5;t>0;t--){r.globalAlpha=.09,r.fillStyle=`#2f3320`;let n=t*.45;r.fillRect(e.box[0]-n,e.box[2]-n,e.box[1]-e.box[0]+2*n,e.box[3]-e.box[2]+2*n)}r.globalAlpha=1;for(let e=0;e<12e4;e++){let e=X.x0+i()*370,t=X.y0+i()*268;r.globalAlpha=.13+i()*.15,r.fillStyle=[`#5d6c36`,`#9aa864`,`#b0aa73`,`#4f5e2f`][i()*4|0],r.fillRect(e,t,.12+i()*.25,.12+i()*.25)}r.globalAlpha=1,$u=r.getImageData(0,0,e,t);let c=new Xa(n);return c.colorSpace=b,c.anisotropy=8,c}const cd=(e,t)=>{let r=document.createElement(`canvas`);r.width=r.height=512;let i=r.getContext(`2d`);i.fillStyle=t,i.fillRect(0,0,512,512),e(i,(e,t,n,r)=>{for(let i of[-512,0,512])for(let a of[-512,0,512])e+i>-n&&e+i<512+n&&t+a>-n&&t+a<512+n&&r(e+i,t+a)});let a=new Xa(r);return a.wrapS=a.wrapT=n,a.anisotropy=8,a},ld=()=>cd((e,t)=>{let n=Ec(71);e.lineCap=`round`;for(let r=0;r<9e3;r++){let i=62+r/9e3*76+n()*54,a=n()*6.28,o=9+n()*16;e.strokeStyle=`rgb(${i},${i},${i})`,e.lineWidth=1.4+n()*1.6,t(n()*512,n()*512,30,(t,n)=>{e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+Math.cos(a)*o*.5+3,n+Math.sin(a)*o*.5,t+Math.cos(a)*o,n+Math.sin(a)*o),e.stroke()})}},`#686868`),ud=()=>cd((e,t)=>{let n=Ec(72);for(let r=0;r<5200;r++){let i=96+n()*66,a=r<4700?1+n()*2.2:2.5+n()*4.5,o=n()*3;t(n()*512,n()*512,9,(t,n)=>{e.fillStyle=`rgba(60,60,60,.45)`,e.beginPath(),e.ellipse(t+1,n+1.2,a,a*.7,o,0,7),e.fill(),e.fillStyle=`rgb(${i},${i},${i})`,e.beginPath(),e.ellipse(t,n,a,a*.7,o,0,7),e.fill()})}},`#808080`);function dd(e,t=[370,268]){let r=/* @__PURE__ */ new Uint8Array(262144);Ju.forEach((e,t)=>{r[t*4]=r[t*4+1]=r[t*4+2]=e*255,r[t*4+3]=255});let i=new za(r,256,256);i.wrapS=i.wrapT=n,i.minFilter=s,i.magFilter=o,i.generateMipmaps=!0,i.needsUpdate=!0;let a={tTurf:{value:ld()},tGrav:{value:ud()},tCloud:{value:i}},c=e=>`vec3(${e.map(e=>e.toFixed(3))})`;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D tTurf, tGrav, tCloud;`).replace(`#include <map_fragment>`,`
      vec2 P = vW.xz, wob = (vec2(texture2D(tCloud, P / 23.).r, texture2D(tCloud, P / 23. + .37).r) - .5) * .8 + (vec2(texture2D(tCloud, P / 5.1 + .2).r, texture2D(tCloud, P / 5.1 + .7).r) - .5) * .42;
      vec3 gc = texture2D(map, vMapUv + wob / vec2(${t[0].toFixed(1)}, ${t[1].toFixed(1)})).rgb; float gr = smoothstep(-.015, .03, gc.g - gc.r), n = smoothstep(.2, .8, texture2D(tCloud, P / 83.).r * .6 + texture2D(tCloud, P / 21.).r * .4);
      float dt = texture2D(tTurf, P / 1.7).r * texture2D(tTurf, P.yx / 4.3 + .3).r * 4.4, dg = texture2D(tGrav, P / 1.5).r * texture2D(tGrav, P.yx / 4.9 + .3).r * 3.9;
      gc *= mix(mix(.88, 1.1, n) * dg, dt, gr); gc *= mix(vec3(1.), mix(${c(Zu)}, ${c(Xu)}, n), gr); diffuseColor.rgb *= gc;`)},e}const fd=[[-258,-240],[-285,-110],[-300,-20],[-306,26],[-556,30],[-560,-300],[-525,-640],[-300,-640]],pd=[[[-332,-232],[-344,-236],[-399,-140],[-390,-116],[-374,-132]],[[-436,-470],[-452,-470],[-470,-392],[-458,-374]],[[-268,-214],[-277,-214],[-282,-190],[-272,-188]],[[-352,-292],[-360,-290],[-376,-250],[-366,-246]]],md={part:[[[-165,-168],[-176,-150],[-207,-127],[-222,-150],[-224,-184],[-190,-186]]],belts:[]};{let e=Ec(77);for(let t=-9;t<=9;t++)for(let n=-9;n<=9;n++)if(e()>.62){let r=-61+t*402,i=42+n*402,a=90+e()*240;if(Math.hypot(r+60,i-20)<380||r<-240&&r>-640&&i<40&&i>-660)continue;e()>.5?md.belts.push([r+14,i+20,r+14,i+20+a]):md.belts.push([r+20,i+14,r+20+a,i+14])}}function hd(e,t){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=t/e,a=(X.x0+X.x1)/2,o=(X.y0+X.y1)/2;r.setTransform(i,0,0,-i,t/2-a*i,t/2+o*i),r.lineCap=r.lineJoin=`round`;let s=(e,t)=>{r.fillStyle=t,r.beginPath(),e.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e)),r.closePath(),r.fill()};r.fillStyle=`#7d8b4c`,r.fillRect(a-e,o-e,e*2,e*2);let c=[`#87924f`,`#74853f`,`#a39f5e`,`#b3a468`,`#7f8b4a`,`#6b7a40`,`#7b6f50`,`#97985a`,`#6f6248`];for(let t=-12;t<12;t++)for(let n=-12;n<12;n++){let i=Ec((t+40)*977+(n+40)*131),s=-61+t*402,l=42+n*402,u=1+(i()*3|0),d=i()>.5;if(!(Math.abs(s+201-a)>e/2+400||Math.abs(l+201-o)>e/2+400))for(let e=0;e<u;e++){let t=s+7+(d?e*388/u:0),n=l+7+(d?0:e*388/u),a=d?388/u-4:388,o=d?388:388/u-4;r.fillStyle=c[i()*c.length|0],r.fillRect(t,n,a,o);for(let e=0;e<46;e++){let e=t+i()*a,s=n+i()*o;r.globalAlpha=.05+i()*.05,r.fillStyle=i()>.5?`#55612f`:`#c2b67c`,r.fillRect(e,s,Math.min(t+a-e,d?2+i()*7:30+i()*110),Math.min(n+o-s,d?30+i()*110:2+i()*7))}r.globalAlpha=1}}for(let e=26;e>0;e--){r.globalAlpha=.13,r.fillStyle=`#7d8b4c`;let t=6+e*4.2;r.beginPath(),r.roundRect(X.x0-t,X.y0-t,X.x1-X.x0+2*t,X.y1-X.y0+2*t,t),r.fill()}r.globalAlpha=1,r.fillStyle=`#7d8b4c`,r.fillRect(X.x0-5,X.y0-5,X.x1-X.x0+10,X.y1-X.y0+10);let l=Ec(95);s(fd,`#5f6239`);for(let e=0;e<420;e++){let e=-556+l()*290,t=-630+l()*655;qu(e,t,fd)&&(r.globalAlpha=.12,r.fillStyle=l()>.5?`#4a4e2c`:`#7d7a4c`,r.beginPath(),r.ellipse(e,t,3+l()*6,14+l()*40,-.25+l()*.3,0,7),r.fill())}r.globalAlpha=1;for(let e of pd){r.strokeStyle=`#a69c66`;for(let t of[9,6,3])r.globalAlpha=.22,r.lineWidth=t,r.beginPath(),e.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e)),r.closePath(),r.stroke();r.globalAlpha=.75,s(e,`#a69c66`),r.globalAlpha=1}r.strokeStyle=r.fillStyle=`#2f3a1c`;for(let e of md.part)for(let t of[14,9,4])r.globalAlpha=.28,r.lineWidth=t,r.beginPath(),e.forEach((e,t)=>t?r.lineTo(e[0]+3,e[1]-2):r.moveTo(e[0]+3,e[1]-2)),r.closePath(),r.stroke(),r.fill();for(let[e,t,n,i]of md.belts)for(let a of[13,8])r.globalAlpha=.25,r.lineWidth=a,r.beginPath(),r.moveTo(e+6,t+2),r.lineTo(n+6,i+2),r.stroke();r.globalAlpha=1,s([[-46,148],[122,148],[124,146.5],[300,250],[330,420],[-46,420]],`#62753d`),r.globalAlpha=.3,r.lineWidth=.5;for(let e=0;e<280;e++){r.strokeStyle=e%2?`#74864a`:`#546634`;let t=154+e;r.beginPath(),r.moveTo(-46,t),r.lineTo(Math.min(330,124+(t-146)*1.69),t+5),r.stroke()}r.globalAlpha=1;for(let e=0;e<300;e++)r.globalAlpha=.06,r.fillStyle=l()>.5?`#5d6c36`:`#a8a566`,r.beginPath(),r.ellipse(a+(l()-.5)*640,o+(l()-.5)*540,4+l()*16,3+l()*9,l()*3,0,7),r.fill();r.globalAlpha=1;let u=(e,t)=>{for(let[n,i,a]of[[t+7,`#6c7b42`,.8],[t+1.5,`#a59a77`,1],[t,`#bcb092`,1],[t*.45,`#c6bb9d`,.6],[t*.1,`#8b8b62`,.5]])r.globalAlpha=a,r.strokeStyle=i,r.lineWidth=n,r.beginPath(),e.forEach((e,t)=>t?r.lineTo(...e):r.moveTo(...e)),r.stroke();r.globalAlpha=1};u([[-4600,40],[-600,37.5],[-420,35.5],[-240,36.2]],9.5),u([[110,44],[130,44],[4600,46]],9.5),u([[-54.5,140],[-54,160],[-50,4600]],9),u([[-61,-110],[-61,-120],[-64,-4600]],9),u([[-151,-110],[-151,-120],[-153,-262],[-62,-268]],5);let d=new Xa(n);return d.colorSpace=b,d.anisotropy=8,d}function gd(){let e=(X.x0+X.x1)/2,t=(X.y0+X.y1)/2,n=(X.x1-X.x0)/2,r=(X.y1-X.y0)/2,i=[],a=new wa,o=innerWidth<761?1024:2048;for(let e=-n;e<n;e+=2)i.push([e,-r]);for(let e=-r;e<r;e+=2)i.push([n,e]);for(let e=n;e>-n;e-=2)i.push([e,r]);for(let e=r;e>-r;e-=2)i.push([-n,e]);let s=(o,s,c,l)=>{let u=[],d=[],f=[],p=i.length;o.forEach((a,o)=>i.forEach(([i,c],l)=>{let m=e+i*(1+a/n),h=t+c*(1+a/r),g=Ru(300,1100,a),_=(a?Vu(m,h):Uu(m,h))*(1-g)-9*g;if(u.push(m,_,-h),d.push((m-e)/s+.5,(h-t)/s+.5),o){let e=(o-1)*p+l,t=(o-1)*p+(l+1)%p;f.push(e,t+p,t,e,e+p,t+p)}}));let m=new un;if(m.setAttribute(`position`,new G(u,3)),m.setAttribute(`uv`,new G(d,2)),m.setIndex(f),m.computeVertexNormals(),m.attributes.normal.getY(5)<0){for(let e=0;e<f.length;e+=3){let t=f[e];f[e]=f[e+1],f[e+1]=t}m.setIndex(f),m.computeVertexNormals()}let h=new Sn(m,dd(new bs({map:c,roughness:1}),[s,s]));h.receiveShadow=!0,a.add(h)};return s([0,3,9,20,40,75,130,230,420,640],1720,hd(1720,o)),s([640,1100,1900,3200,4400],9200,hd(9200,o)),a}function _d(e){let t=(X.x1-X.x0)/2,n=(X.y1-X.y0)/2,r=new qn(X.x1-X.x0,X.y1-X.y0,t,n);r.rotateX(-Math.PI/2);let i=(X.x0+X.x1)/2,a=(X.y0+X.y1)/2,o=r.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e)+i,n=a-o.getZ(e);o.setXYZ(e,t,Uu(t,n),-n)}r.computeVertexNormals();let s=new Sn(r,dd(new bs({map:sd(),bumpMap:e,bumpScale:1.2,roughness:1})));s.receiveShadow=!0;let c=new wa;return c.add(s),{group:c,mesh:s}}const vd=e=>new V(...e);function yd(e,t,n,r,i,a={}){e.as(i,()=>{let i=Math.hypot(r[0]-n[0],r[1]-n[1]),o=a.style===`wire`,s=Math.max(1,Math.round(i/(a.gap||(o?4.2:2.6)))),c=Array.from({length:s+1},(e,t)=>{let i=n[0]+(r[0]-n[0])*t/s,a=n[1]+(r[1]-n[1])*t/s;return[i,Uu(i,a),-a]}),l=a.h||1.05,u=a.c||`#e8e3d4`,d=new V(n[1]-r[1],0,n[0]-r[0]).normalize(),f=Math.atan2(r[1]-n[1],r[0]-n[0]);if(o){for(let n of c)e.in(n[0],n[1],n[2],t()*6,()=>{let n=1.15+t()*.2,r=new Co(.055+t()*.015,.075,n+.4,7);r.rotateX((t()-.5)*.09),r.rotateZ((t()-.5)*.09),r.translate(0,n/2-.2,0),e.add(r,`wood`,u,.16)});for(let t of[.35,.68,1.02])for(let n=0;n<s;n++){let r=c[n],i=c[n+1];e.plate([[r[0],r[1]+t,r[2]],[i[0],i[1]+t,i[2]],[i[0],i[1]+t-.012,i[2]],[r[0],r[1]+t-.012,r[2]]],.012,`paint`,`#6f6d68`,d)}}else{for(let t of c)e.in(t[0],t[1],t[2],f,()=>{e.box(0,-.3,0,.12,l+.3,.12,`paint`,u,.06);let t=new wo(.1,.07,4);t.rotateY(Math.PI/4),t.translate(0,l+.035,0),e.add(t,`paint`,u,.04)});for(let n=0;n<s;n++)for(let r of a.rails||[.92,.5]){let i=vd(c[n]).addScaledVector(d,.075),a=vd(c[n+1]).addScaledVector(d,.075),o=()=>(t()-.5)*.025,s=.125,l=r+o(),f=r+o();e.plate([[i.x,i.y+l,i.z],[a.x,a.y+f,a.z],[a.x,a.y+f-s,a.z],[i.x,i.y+l-s,i.z]],.03,`paint`,u,d,.07)}}})}function bd(e,t,n,r,i=0){e.as(r,()=>e.in(t,Uu(t,n),-n,i,()=>{let t=`#6d5c49`,n=(t,n,r)=>{let i=vd(t),a=vd(n),o=new wn(r,i.distanceTo(a),r*.5);o.applyQuaternion(new Ee().setFromUnitVectors(new V(0,1,0),a.clone().sub(i).normalize())),o.translate((i.x+a.x)/2,(i.y+a.y)/2,(i.z+a.z)/2),e.add(o,`metal`,`#6a6660`)};e.cyl(0,-.5,0,.155,.1,8.8,`wood`,t,11),e.cyl(0,8.3,0,.1,.02,.07,`wood`,`#574a3b`,11),e.box(0,7.42,.13,2.05,.13,.1,`wood`,t);for(let e of[-1,1])n([e*.62,7.46,.19],[0,6.85,.13],.035);for(let t of[-.85,-.4,.4,.85])e.cyl(t,7.55,.13,.014,.014,.1,`metal`,`#5b5852`,5),e.cyl(t,7.62,.13,.05,.035,.06,`glass`,`#8fb0a4`,9),e.cyl(t,7.68,.13,.035,.028,.05,`glass`,`#8fb0a4`,9)}))}function xd(e,t){e.as(`guess`,()=>{for(let[n,r,i]of t)for(let t=0;t<n.length-1;t++)for(let a of[-.85,.85]){let o=n[t],s=n[t+1],c=new V(o[0]+r*a,Uu(...o)+7.72,-o[1]+i*a),l=new V(s[0]+r*a,Uu(...s)+7.72,-s[1]+i*a),u=c.clone().add(l).multiplyScalar(.5);u.y-=.9+t%3*.12,e.add(new _s(new ho(c,u,l),12,.016,3),`paint`,`#3a3a38`)}})}const Sd=[[-156.7,76.9,`h`],[-148.3,86.7,`h`],[-151.5,100.4,`b`],[-145.9,78.5,`h`],[-73.2,107.2,`b`],[-93.6,86,`h`],[-83.9,61.9,`b`],[-97.6,102.1,`h`],[-92,69.9,`w`],[-68.4,27.9,`s`]],Cd=[[-64.6,59.8,1.1],[-66.3,60,.9],[-112.9,19.4,1],[-112.9,14.3,.8],[-119.7,-55,.8],[-119.7,-58,.8]];function wd(e){let t=Ec(77),n=(t,n,r,i)=>e.in(t,Uu(t,n),-n,r,i),r=(e,t,n,r,i)=>{for(let a=-r/2;a<=r/2+.01;a+=.5)Cd.push([e+Math.cos(n)*a,t+Math.sin(n)*a,i])},i=(n,r,i=4.6,a=`#c3b189`)=>{for(let t of[-i*.36,0,i*.36])e.box(t,-.1,0,.12,.24,n*.27,`wood`,`#8f8069`);for(let o=0;o<r;o++)for(let r=0;r<n;r++)e.box((t()-.5)*.3,.15+o*.075,(r-(n-1)/2)*.27,i*(.94+t()*.06),.045,.235,`wood`,a,.16)},a=(n,r,i=.42)=>{for(let t of[-1,1])e.box(t*(n/2+.05),-.2,0,.08,r+.35,.08,`wood`,`#7c6b56`);for(let a=0;a<r;){let r=.075+t()*.02;for(let o=-n/2+r;o<n/2;){let n=.06+t()*.045,r=new Co(n,n,i*(.9+t()*.15),6,1);r.rotateY(t()*3),r.rotateX(Math.PI/2),r.translate(o+n,a+.08,(t()-.5)*.07),e.add(r,`plank`,t()>.5?`#b89f78`:t()>.5?`#8d7759`:`#cbb58d`,.12),o+=n*2}a+=r*1.85}},o=()=>{for(let n=0;n<16;n++){let n=new wn(1+t()*1.7,.05+t()*.07,.12+t()*.12);n.rotateZ((t()-.5)*.5),n.rotateY(t()*6.3),n.translate((t()-.5)*1.3,.1+t()*.45,(t()-.5)*1.1),e.add(n,`wood`,t()>.5?`#c9bda2`:`#a89a80`,.15)}};for(let[e,a,o]of[[-95,2,.1],[-101.6,5.7,.12],[-101.4,10,.05],[-100.1,14.8,.16],[-99.8,20.4,0]])r(e,a,o,3.8,1.15),n(e,a,o,()=>i(6,5+(t()*4|0)));e.as(`part`,()=>Sd.forEach(([r,s,c],l)=>{Cd.push([r,s,1.3]),n(r,s,t()*3,()=>c===`b`?i(4,4,3.6,`#cdc1a6`):c===`w`?a(2.6,1.1):c===`s`?e.ball(0,-.35,0,2.1,`cement`,`#d3c6a4`,.42,18):o())})),e.as(`guess`,()=>{for(let[e,t,i,o]of[[-36,71.5,0,3],[-115.7,60.5,Math.PI/2,3.2],[-117,100.6,0,2.6],[-20,-56,0,3],[-197.5,17,Math.PI/2,2.4]])r(e,t,i,o,.55),n(e,t,i,()=>a(o,1.25));for(let[t,r,i,a]of[[-20.5,65.5,1.5,8],[-122,64,1.45,8],[-106,100,.2,7]])n(t,r,i,()=>{for(let t of[-1,1])e.cyl(t*a/2,-.3,0,.06,.05,2.4,`wood`,`#8a7a64`,8),e.box(t*a/2,1.95,0,.06,.07,1.1,`wood`,`#8a7a64`);for(let t of[-.45,.45]){let n=new _s(new ho(new V(-a/2,2.02,t),new V(0,1.8,t),new V(a/2,2.02,t)),8,.006,3);e.add(n,`paint`,`#8f8d86`)}let t=-a/2+.7;for(let n=0;n<6&&t<a/2-1;n++){let r=[1.5,.7,.5,1.2,.6,.55][n],i=[1.15,.9,.75,1.2,.8,.6][n],a=n%3?.45:-.45,o=new qn(r,i,8,5),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setZ(e,Math.sin(s.getX(e)*7+n)*.05*(.5-s.getY(e)/i)+(.5-s.getY(e)/i)*.1);o.computeVertexNormals();let c=1.91-i/2-n%2*.02;o.translate(t+r/2,c,a),e.add(o,`cloth`,[`#f0ede4`,`#b9c4cf`,`#e6dccb`,`#f3f1ea`,`#9fae9a`,`#d8c2b4`][n],.03),t+=r+.22}});r(-126.5,-3,.5,2.6,1.05),n(-126.5,-3,.5,()=>{let t=(t,n,r)=>{let i=new hs(r,.035,5,24);i.translate(t,r,n),e.add(i,`metal`,`#5d564d`),e.in(t,r,n,0,()=>{let t=new Co(.08,.08,.2,9);t.rotateX(Math.PI/2),e.add(t,`wood`,`#7a3f2b`);for(let t=0;t<12;t++){let n=new wn(.035,r-.06,.03);n.translate(0,r/2,0),n.rotateZ(t*Math.PI/6),e.add(n,`wood`,`#7a3f2b`,.1)}})};for(let e of[-.72,.72])t(-1.05,e,.58),t(1.05,e,.48);for(let[t,n]of[[-1.05,.58],[1.05,.48]])e.box(t,n-.05,0,.11,.11,1.4,`wood`,`#6b4a35`);e.box(0,.62,0,2.9,.09,.13,`wood`,`#6b4a35`),e.box(0,.78,0,3,.06,1.12,`wood`,`#8a7355`);for(let t of[-.56,.56])e.box(0,.82,t,3,.4,.04,`wood`,`#5c6b52`);for(let t of[-1.5,1.5])e.box(t,.82,0,.04,.4,1.12,`wood`,`#5c6b52`);e.box(2.55,.42,0,2.3,.07,.09,`wood`,`#6b4a35`)})})}const Td=(e,t)=>`https://web.archive.org/web/${e}id_/http://${t}`,Ed=`beaumontheritage.com/wp-content/uploads/`,Dd={P48:[`Aerial photo, about 1948`,Td(`20150819035558`,Ed+`2014/01/Downtown-yes-Beaumont-1948-Scan.jpg`)],A:[`Same aerial with the society's labels`,Td(`20150818210347`,Ed+`2014/01/Beaumont-abt-1948-described.jpg`)],P55:[`Aerial photo, about 1955`,Td(`20150819025752`,Ed+`2014/01/Beaumont-c.-1955.jpg`)],P67:[`Colour aerial, 1967`,Td(`20150819040821`,Ed+`2014/01/Beaumont-1967-smaller.jpg`)],C:[`Beaumont Businesses, society PDF`,Td(`20231103232243`,`www.`+Ed+`2021/04/Beaumont-Businesses.pdf`)],H:[`Homes, society PDF`,Td(`20231104004741`,`www.`+Ed+`2021/04/Homes.pdf`)],T:[`Timeline, society PDF`,Td(`20231104003616`,`www.`+Ed+`2021/04/Website-Intro-Timeline.pdf`)],B:[`1978 Representative articles`,`https://www.beaumontheritage.com/?page_id=78`],D:[`Beaumont booklet, C. Hudson, 2017`,`https://www.prairie-towns.com/beaumont-book.pdf`],V:[`Society page on St. Vital Church`,`https://www.beaumontheritage.com/?page_id=603`],M:[`Old photos of the Magnan house`,Td(`20231104083011`,`www.`+Ed+`2021/03/Magnan-house.png`)],W:[`Church photo, 2010, public domain`,`https://commons.wikimedia.org/wiki/File:Saint_Vital_Roman_Catholic_Church_Beaumont_Alberta_Canada_01A.jpg`],O:[`Church outline, © OpenStreetMap contributors`,`https://www.openstreetmap.org/copyright`]},Od={church:{name:`St. Vital Church`,when:`Begun 1919, opened November 14, 1921`,text:[`The brick church on the hill, and still standing today. It replaced a wooden church that burned on February 10, 1918.`,`The entrance faces west to 50 Street. The bell, Marie-Vitaline, came in November 1920.`],place:3,look:3,know:`Every side shows in at least one photo. The outline comes from the building that stands there now.`,guess:`The sacristy windows at the east end, the shape of the steps, and the exact grey of the belfry in 1948. Window bars, brickwork and the cross follow a 2010 photo, so small repairs since then may show.`,src:[`P48`,`P55`,`P67`,`W`,`O`,`V`,`D`,`T`]},gagnon:{name:`Gagnon house`,when:`Built 1912, removed 1985`,text:[`Built for Ludger and Rose Gagnon for $1,000, straight across the street from the church. Napoléon Bérubé bought it in 1927.`,`Efforts to save it were unsuccessful.`],place:3,look:3,know:`Seen from the north, east and south in photos and a 1986 drawing.`,guess:`The lower west side and the front door. The cream and red paint comes from a later colour photo and may not be right for 1948.`,src:[`P48`,`A`,`P67`,`H`]},hermary:{name:`LeBlanc garage`,when:`Built 1947, later Hermary Motors`,text:[`Raymond LeBlanc built this garage on 50 Avenue in 1947 and sold it two years later.`,`John Hermary bought it and ran it as Hermary Motors from 1951 to 1961.`],place:3,look:3,know:`All four sides show between the 1948 and 1955 photos.`,guess:`The colour of the dark side walls. The stepped front is from the 1955 photo.`,src:[`P48`,`A`,`P55`,`C`]},rw:{name:`Magnan store, later the Red & White`,when:`Rebuilt after a fire in the winter of 1937`,text:[`A store had stood here since about 1898, when Irénée Lavigne opened it facing the church. The building Alcide Magnan rented burned just after Christmas, and he rebuilt.`,`It later became the Chateau on the Hill restaurant.`],place:3,look:3,know:`The street front copies the layout in an undated street photo.`,guess:`Whether the Red & White sign was up yet. The history book says the name came in 1950, but the photo shows the sign with J. A. Magnan still painted above it, and he had the store until then. The back and the sign colours are guesses too.`,src:[`P48`,`A`,`P67`,`C`]},gobeil:{name:`Beaumont Garage`,when:`Built 1928 by Ernest Klatt`,text:[`Henri Gobeil bought it in the early 1930s, 1931 or 1933 depending on the source. The family lived upstairs for 12 years, with water and coal carried up by hand.`],place:2,look:2,know:`The street front shows in the 1948 aerial and in a street photo with the White Rose lettering.`,guess:`The back and north side. The 1948 photo cuts off at this building.`,src:[`P48`,`A`,`P67`,`C`,`B`]},dubord:{name:`Dubord house`,when:`Built 1919, moved October 2020`,text:[`Léopold Magnan bought the house in 1947. It later had a gas pump out front. The pool hall next door came in 1950, so it is not shown.`,`It is now known as the Magnan house.`],place:3,look:3,know:`The front and both ends show in photos from three different dates.`,guess:`Green trim in 1948. We only know it was green later on.`,src:[`P48`,`A`,`M`,`C`]},wmagnan:{name:`Wilfrid Magnan store`,when:`Butcher shop 1925, general store 1928`,text:[`It began as a butcher shop in the basement. By 1948 Maurice Magnan was running it. Wilfrid raised mink out back until 1941.`,`It was replaced by a bigger store in 1954.`],place:3,look:2,know:`The white east side shows in 1948. An undated street photo shows the tall front with the M. Magnan sign, the big shop window and the boxes. Another shows feed sacks on a plank walk.`,guess:`That the front faced 50 Avenue. The 1948 photo shows no lettering on the east side, and a pale upright strip where the end of this front would be. The goods in the window are typical ones.`,src:[`P48`,`A`,`C`]},smallstore:{name:`Small building south of the crossroads`,when:`Dates unknown`,text:[`It stood right beside the Magnan store. No source we have names it.`],place:3,look:2,know:`The peaked front shows in 1948 and 1967.`,guess:`What it was used for, and the back.`,src:[`P48`,`P67`]},demers:{name:`Demers store`,when:`About 1924 to February 11, 1954`,text:[`Pat Demers kept store here. Léopold Magnan ran a pool hall in it from 1935, and it became an egg grading station in 1944.`,`It burned in 1954.`],place:3,look:2,know:`The white front and long roof show in 1948.`,guess:`The shop windows and doors, which are too small to make out.`,src:[`P48`,`A`,`B`,`C`]},charbonneau:{name:`Charbonneau home and smithy`,when:`Blacksmith 1919 to 1945`,text:[`Hermas Charbonneau was the blacksmith and also carried water to the school. Marie-Louise Charbonneau ran the post office from the house from 1925 to 1955.`],place:3,look:1,know:`The spot is labelled on the 1948 photo.`,guess:`Most of the detail, and which shed was the smithy.`,src:[`P48`,`A`,`C`]},vaugeois:{name:`Vaugeois pool hall`,when:`Bank to 1926, pool hall from 1928`,text:[`First Fred Dubord's home, then the Banque d'Hochelaga. Alexandre Vaugeois bought it in 1927 and died the next year. The family kept the pool room going.`],place:2,look:1,know:`Part of the roof and east side show above the trees in 1948.`,guess:`The shape follows a photo on the pool hall page of the history book. It has no caption, so we think it is this building but cannot be sure. The colour is a guess.`,src:[`P48`,`A`,`C`,`D`]},coop:{name:`Co-op egg building`,when:`About 1947 to 1962`,text:[`Home of the egg marketing co-op. It burned in 1962 and was rebuilt the same year.`],place:2,look:2,know:`The long white sides show in 1948.`,guess:`The doors and windows, and the south and west sides.`,src:[`P48`,`A`]},school:{name:`Village school`,when:`Replaced by Bellevue School in 1949`,text:[`The village had a school from about 1902. This is how it looked in its last years.`,`A 1978 article describes the school of the early 1900s: one room, up to 40 children, and a wood stove in the middle.`],place:2,look:2,know:`The hipped roof, the row of six tall windows, the lower block and the small tower show in 1948.`,guess:`The south and west sides, the door, the flagpole, and the desks and blackboard inside. The stove comes from the 1978 article.`,src:[`P48`,`A`,`D`,`B`]},convent:{name:`Convent`,when:`Built 1936 or 1939, sources differ`,text:[`The second convent in the village. The first opened in another house in 1932.`],place:1,look:2,know:`The long white east side shows in 1948.`,guess:`The height and the exact spot. The 1948 and 1967 photos disagree by about 10 metres.`,src:[`P48`,`A`,`P67`,`B`,`D`]},andringa:{name:`Andringa house`,when:`Built 1922`,text:[`The society notes that it later became Maison Rouge.`],place:1,look:1,know:`The society labels it on the 1948 photo.`,guess:`The colour and most of the detail. Its exact distance from the school is uncertain.`,src:[`P48`,`A`]},rectory:{name:`Rectory`,when:`Built 1917 or 1919, gone by 1958`,text:[`The priests' house, on the edge of the hill south of the church.`],place:2,look:2,know:`The west and south sides show well in the 1955 photo.`,guess:`The north and east sides.`,src:[`P55`,`D`]},grotto:{name:`Grotto`,when:`Built 1935`,text:[`A stone shrine built by Arthur St. Pierre, who also built the stone fence.`],place:2,look:2,know:`The pale rock mound, its two peaks and small cross, and the stone fence beside it, in 1955 and 1967.`,guess:`The opening and the figure inside. The photos show the back and sides, so it is placed facing the church path.`,src:[`P55`,`P67`,`D`]},kiosk:{name:`Gas kiosk`,when:`Dates unknown`,text:[`A little pump house with a Regal gas pump, pictured with the story of the Wilfrid Magnan store.`],place:0,look:3,know:`One photo shows what it looked like.`,guess:`Where it stood, and whether it was still there in 1948.`,src:[`C`,`A`]},well:{name:`Company well`,when:`Shared from July 6, 1922`,text:[`Most village wells came up dry. Napoléon Dansereau had a good one, and a group of residents paid him a dollar for the right to use it.`],place:0,look:1,know:`The history book puts it on the corner of the quarter section northwest of the crossroads.`,guess:`The exact spot. The platform and hand pump follow a photo printed with the story.`,src:[`C`]},cemetery:{name:`Parish cemetery`,when:`Marked out about 1902 or 1903`,text:[`It is still in use, east of the church.`],place:3,look:2,know:`The boundary and the central walk. 33 markers stand where the 1948 photo shows them.`,guess:`Another 61 come from the 1955 and 1967 photos and may be newer. Shapes are typical of the time, and every stone is left blank.`,src:[`P48`,`P55`,`P67`,`O`,`D`]}},kd={name:`Unnamed building`,when:`Standing about 1948`,text:[`It shows in the 1948 photo, but no source we have says whose it was.`],place:2,look:1,know:`Its spot and rough size.`,guess:`Its use, its colour, small details and the sides that face away from the camera.`,src:[`P48`]};Object.assign(Od,{"u-windmill":{...kd,name:`Windmill`,text:[`A farm windmill behind the Gagnon house. It shows in the 1948 photo.`],look:2,guess:`The height, about 10 metres here, and the style of the wheel.`},"u-barn":{...kd,name:`Farm building`,text:[`A long unpainted building at the end of the farm lane. No source we have says whose it was.`],look:2,guess:`Its use, the doors and the south side.`},"u-garage":{...kd,name:`Two-door garage`,look:2,text:[`A flat-roofed building with two wide doors. No source we have names it.`],src:[`P48`,`P67`]},"u-rshed":{...kd,name:`Shed behind the rectory`,when:`Seen about 1955`,text:[`It shows in the 1955 photo. It may or may not have been there in 1948.`],src:[`P55`]}});const Ad=(e,t,n)=>{let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`),e,t),r},jd=(e,t,r)=>{let i=new Xa(e);return i.wrapS=i.wrapT=n,i.repeat.set(1/t[0],1/t[1]),i.anisotropy=8,r&&(i.colorSpace=b),i},Md=e=>`rgb(${e|0},${e|0},${e|0})`,Nd={brick:[[2.4,1.6],(e,t,n)=>{let r=Ec(3);e.fillStyle=Md(205),e.fillRect(0,0,t,n);let i=n/10,a=t/6;for(let t=0;t<10;t++)for(let n=-1;n<6;n++)e.fillStyle=Md(196+r()*59),e.fillRect((n+t%2/2)*a+1.5,t*i+1.5,a-3,i-3)}],clap:[[2.88,1.92],(e,t,n,r)=>{let i=Ec(21),a=n/16;for(let n=0;n<16;n++){let o=i()*t,s=[0,0].map(()=>232+i()*23);for(let i of[0,1]){let c=i?o:0,l=i?t:o,u=r?255:s[i],d=e.createLinearGradient(0,n*a,0,(n+1)*a);r?(d.addColorStop(0,Md(70)),d.addColorStop(.86,Md(235)),d.addColorStop(.9,Md(20)),d.addColorStop(1,Md(60))):(d.addColorStop(0,Md(u*.9)),d.addColorStop(.1,Md(u*.97)),d.addColorStop(.8,Md(u)),d.addColorStop(.87,Md(u*.98)),d.addColorStop(.9,Md(u*.72)),d.addColorStop(1,Md(u*.78))),e.fillStyle=d,e.fillRect(c,n*a,l-c+1,a+1)}e.fillStyle=Md(r?60:158),e.fillRect(o,n*a,1.6,a*.88);for(let r=0;r<26;r++)e.globalAlpha=.1,e.fillStyle=Md(i()>.5?120:255),e.fillRect(i()*t,(n+i()*.85)*a,30+i()*120,1);e.globalAlpha=1}}],board:[[2.4,2.4],(e,t,n,r)=>{let i=Ec(5),a=t/13;for(let t=0;t<13;t++){let o=r?205+i()*40:176+i()*74;e.fillStyle=Md(o),e.fillRect(t*a,0,a+1,n);for(let r=0;r<40;r++)e.globalAlpha=.1+i()*.16,e.fillStyle=Md(o-75),e.fillRect(t*a+i()*a,i()*n,1+i(),40+i()*260);for(let r=0;r<3;r++)e.globalAlpha=.5,e.fillStyle=Md(o-90),e.beginPath(),e.ellipse(t*a+a*(.25+i()*.5),i()*n,2.5+i()*2,4+i()*5,0,0,7),e.fill();e.globalAlpha=1,e.fillStyle=Md(r?10:66),e.fillRect(t*a-1,0,3+i()*2.5,n)}}],shingle:[[2.8,2.08],(e,t,n,r)=>{let i=Ec(9),a=n/16;for(let n=15;n>=0;n--){let o=0;for(;o<t;){let s=Math.min(t-o,t/30+i()*t/17),c=i()*a*.16,l=165+i()*90,u=e.createLinearGradient(0,n*a,0,(n+1)*a+c);if(r?(u.addColorStop(0,Md(40)),u.addColorStop(1,Md(200+i()*55))):(u.addColorStop(0,Md(l*.7)),u.addColorStop(.3,Md(l*.95)),u.addColorStop(1,Md(l))),e.fillStyle=u,e.fillRect(o,n*a,s+.5,a+c),e.fillStyle=Md(r?0:74),e.fillRect(o,n*a,1.8,a+c),e.fillRect(o,(n+1)*a+c-2.4,s,2.4),!r)for(let t=0;t<4;t++)e.globalAlpha=.16,e.fillStyle=Md(60),e.fillRect(o+i()*s,n*a,1,a),e.globalAlpha=1;o+=s}}}],stone:[[2.4,1.6],(e,t,n)=>{let r=Ec(12);e.fillStyle=Md(235),e.fillRect(0,0,t,n);for(let i=0;i<700;i++)e.globalAlpha=.25,e.fillStyle=Md(180+r()*75),e.fillRect(r()*t,r()*n,2+r()*5,2+r()*4);e.globalAlpha=1,e.fillStyle=Md(175);for(let r of[0,n/2])e.fillRect(0,r,t,2.5);e.fillRect(t*.25,0,2.5,n/2),e.fillRect(t*.75,n/2,2.5,n/2)}],metal:[[1.6,1.6],(e,t,n)=>{for(let r=0;r<8;r++){let i=e.createLinearGradient(r*t/8,0,(r+1)*t/8,0);i.addColorStop(0,Md(205)),i.addColorStop(.5,Md(255)),i.addColorStop(1,Md(205)),e.fillStyle=i,e.fillRect(r*t/8,0,t/8+1,n)}}]},Pd={clap:`float grime = smoothstep(1.3, .1, vG - b * .7); diffuseColor.rgb *= mix(.89, 1.05, a) * mix(.965, 1.02, b); diffuseColor.rgb *= 1. - vec3(.1, .125, .17) * smoothstep(.56, .92, st); diffuseColor.rgb *= mix(vec3(1.), vec3(.74, .69, .6), grime * .75); float bd = floor(wP.y / .12); float bare = smoothstep(.7, .78, n3(vec3(wP.x * 1.9, bd * 5.7, wP.z * 1.9)) * .46 + n3(wP * vec3(17., 46., 17.)) * .16 + a * .22 + grime * .2); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .21, .17), bare * .5);`,board:`diffuseColor.rgb *= mix(.78, 1.12, a) * mix(.9, 1.06, b); diffuseColor.rgb *= 1. - .22 * smoothstep(.5, .9, st); diffuseColor.rgb *= mix(vec3(1.), vec3(.68, .68, .58), smoothstep(.9, .0, vG - b * .4) * .8);`,shingle:`diffuseColor.rgb *= mix(.8, 1.14, a) * mix(.9, 1.08, b); float moss = smoothstep(.62, .85, n3(wP * 1.1 + 31.) * .7 + b * .3); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.86, .98, .7), moss * .7);`,metal:`diffuseColor.rgb *= mix(.86, 1.06, a); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.3, .17, .1), smoothstep(.7, .95, b * .55 + st * .5) * .5);`,paint:`diffuseColor.rgb *= mix(.92, 1.03, a); diffuseColor.rgb *= 1. - vec3(.11, .13, .17) * smoothstep(.56, .92, st); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .76, .68), smoothstep(.8, .05, vG - b * .4) * .7);`,other:`diffuseColor.rgb *= mix(.88, 1.05, a) * mix(.96, 1.03, b);`},Fd=(e,t,n,r)=>Ad(e,t,(e,t,i)=>{n&&(e.fillStyle=n,e.fillRect(0,0,t,i)),e.textAlign=`center`,e.textBaseline=`middle`,r(e,t,i)}),Id=(e,t,n,r,i=5)=>{let a=Ec(i);e.fillStyle=r;for(let r=0;r<t*n/900;r++)e.globalAlpha=.1+a()*.3,e.fillRect(a()*t,a()*n,1+a()*5,1+a()*1.6);e.globalAlpha=1},Ld=(e,t,n,r)=>{e.globalCompositeOperation=`destination-out`,Id(e,t,n,`#000`,r),e.globalCompositeOperation=`source-over`},Rd=`Rockwell, "Rockwell Extra Bold", Georgia`,zd={redwhite:Fd(1536,208,`#58201b`,(e,t,n)=>{e.strokeStyle=`#d9cbb0`,e.lineWidth=5,e.strokeRect(8,8,t-16,n-16),e.fillStyle=`#f2e9d5`,e.font=`700 62px Georgia`,e.fillText(`THE`,190,n/2+8),e.fillText(`STORES`,t-200,n/2+8),e.font=`700 124px "Arial Narrow", Arial`,e.fillText(`RED & WHITE`,t/2-20,n/2+8,760),Id(e,t,n,`#58201b`)}),seventysix:Fd(620,520,null,(e,t,n)=>{e.fillStyle=`#5a2a24`,e.font=`italic 700 500px "Times New Roman", Georgia`,e.lineWidth=16,e.strokeStyle=`#5a2a24`,e.lineJoin=`round`,e.strokeText(`76`,t/2-8,n/2+26,t-50),e.fillText(`76`,t/2-8,n/2+26,t-50),Ld(e,t,n,3)}),jamagnan:Fd(900,100,null,(e,t,n)=>{e.fillStyle=`#6d675c`,e.font=`600 76px Arial`,e.fillText(`J. A.  MAGNAN`,t/2,n/2+4,t-20),Ld(e,t,n,9)}),round:Fd(300,300,null,(e,t)=>{e.fillStyle=`#4f2a26`,e.beginPath(),e.arc(t/2,t/2,145,0,7),e.fill(),e.fillStyle=`#efe8d8`,e.beginPath(),e.moveTo(78,66),e.quadraticCurveTo(150,84,222,66),e.lineTo(216,214),e.quadraticCurveTo(150,262,84,214),e.fill(),e.fillStyle=`#8f8577`;for(let[t,n,r]of[[96,104,108],[118,132,64],[104,158,92],[122,186,56]])e.fillRect(t,n,r,9)}),owl:Fd(330,480,`#2c2a27`,(e,t,n)=>{e.strokeStyle=`#e9e2d0`,e.lineWidth=5,e.strokeRect(9,9,t-18,n-18),e.fillStyle=`#ece6d8`,e.beginPath(),e.ellipse(t/2,128,92,100,0,0,7),e.fill(),e.beginPath(),e.ellipse(t/2,205,74,62,0,0,7),e.fill();for(let n of[-1,1])e.fillStyle=`#c9c1ae`,e.beginPath(),e.arc(t/2+n*38,112,34,0,7),e.fill(),e.fillStyle=`#26241f`,e.beginPath(),e.arc(t/2+n*38,112,15,0,7),e.fill();e.beginPath(),e.moveTo(t/2-10,134),e.lineTo(t/2+10,134),e.lineTo(t/2,164),e.fill(),e.fillStyle=`#efe7d3`,e.font=`700 82px "Arial Narrow", Arial`,e.fillText(`WHITE`,t/2,322,260),e.fillText(`OWL`,t/2,400,200),Id(e,t,n,`#5a5348`,4)}),mmagnan:Fd(1500,520,null,(e,t,n)=>{e.fillStyle=`#33383b`,e.font=`700 96px "Arial Narrow", Arial`,e.fillText(`BEAUMONT`,t/2,62,560),e.font=`900 250px Arial`,e.save(),e.transform(1,.035,0,1,0,-26),e.fillText(`M. MAGNAN`,t/2,250,t-20),e.restore(),e.font=`700 104px "Arial Narrow", Arial`,e.fillText(`EPICERIES`,330,440,560),e.fillText(`VIANDES`,t-300,456,500),Ld(e,t,n,8)}),gobeil:Fd(1480,660,null,(e,t,n)=>{e.fillStyle=`#3d464c`,e.font=`700 222px ${Rd}`,e.fillText(`WHITE ROSE`,t/2,112,t-20),e.font=`700 116px ${Rd}`,e.fillText(`BEAUMONT`,t/2-26,322,640),e.fillText(`GARAGE`,t/2-26,472,500),e.font=`700 80px ${Rd}`,e.fillText(`H. GOBEIL`,t/2-26,600,350),Ld(e,t,n,6)})};function Bd(){let e=/* @__PURE__ */ new Map,t={clap:1024,board:1024,shingle:1024},n={brick:.8,clap:1.7,shingle:3.4,board:2},r={metal:.5,shingle:.95,clap:.74};for(let[i,[a,o]]of Object.entries(Nd)){let s=t[i]||512,c=s*a[1]/a[0]|0,l=Ad(s,c,o),u=t[i]?Ad(s,c,(e,t,n)=>o(e,t,n,!0)):l;e.set(i,Fc(new bs({map:jd(l,a,!0),bumpMap:jd(u,a),bumpScale:n[i]||.6,vertexColors:!0,roughness:r[i]||.85,metalness:i===`metal`?.15:0}),i,Pd[i]||Pd.other))}e.set(`paint`,Fc(new bs({vertexColors:!0,roughness:.6}),`paint`,Pd.paint)),e.set(`wood`,Fc(new bs({map:e.get(`board`).map,bumpMap:e.get(`board`).bumpMap,bumpScale:1.4,vertexColors:!0,roughness:.9}),`wood`,Pd.board)),e.set(`plank`,Fc(new bs({vertexColors:!0,roughness:.9}),`plank`,`diffuseColor.rgb *= mix(.84, 1.1, a) * mix(.92, 1.06, b) * mix(.93, 1.05, n3(wP * vec3(23., 3., 23.)));`)),e.set(`enamel`,Fc(new bs({vertexColors:!0,roughness:.24,metalness:.1,envMapIntensity:1.5,side:2}),`enamel`,`float dust = smoothstep(.75, .15, vG - b * .3) * .3 + smoothstep(.5, .9, a) * .03; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .29, .2), dust);`)),e.set(`chrome`,new bs({vertexColors:!0,roughness:.2,metalness:.9,envMapIntensity:1.7,side:2})),e.set(`rubber`,Fc(new bs({vertexColors:!0,roughness:.85,side:2}),`rubber`,`diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.3, .24, .17), smoothstep(.8, .0, vG - b * .3) * .4);`)),e.set(`lamp`,new bs({vertexColors:!0,roughness:.12,metalness:.3,envMapIntensity:1.6})),e.set(`cloth`,new bs({vertexColors:!0,roughness:.95,side:2})),e.set(`clear`,new bs({vertexColors:!0,transparent:!0,opacity:.24,depthWrite:!1,roughness:.06,metalness:.9,envMapIntensity:1.6})),e.set(`blind`,new bs({vertexColors:!0,roughness:.35,envMapIntensity:.8})),e.set(`plaster`,new bs({vertexColors:!0,roughness:.8,flatShading:!0})),e.set(`glass`,new bs({vertexColors:!0,roughness:.16,metalness:.25,envMapIntensity:1.2}));for(let[t,n]of Object.entries(zd)){let r=new Xa(n);r.colorSpace=b,r.anisotropy=8,e.set(`sign:`+t,new bs({map:r,transparent:!0,alphaTest:.35,roughness:.7}))}return Ic(e),e.set(`dome`,new bs({vertexColors:!0,roughness:.42,metalness:.35,envMapIntensity:1.3})),e}function Vd(){let e=Ec(77),t=jd(Ad(256,256,(t,n,r)=>{t.fillStyle=Md(128),t.fillRect(0,0,n,r);for(let i=0;i<9e3;i++)t.fillStyle=Md(60+e()*190),t.fillRect(e()*n,e()*r,1+e()*2,1+e()*2)}),[1,1]);return t.repeat.set(120,88),t}function Hd(e,t,n=.5){let r=e.width,i=e.height,a=new Uint8Array(e.getContext(`2d`).getImageData(0,0,r,i).data.buffer.slice(0));for(let e=0;e<a.length;e+=4)a[e+3]<12&&(a[e]=a[e+1]=a[e+2]=t);let c=(e,t)=>{let r=0;for(let i=3;i<e.length;i+=4)e[i]*t>n*255&&r++;return r/(e.length/4)},l=c(a,1),u=[{data:a,width:r,height:i}],d=a,p=r,m=i;for(;p>1||m>1;){let e=Math.max(1,p>>1),t=Math.max(1,m>>1),n=new Uint8Array(e*t*4);for(let r=0;r<t;r++)for(let t=0;t<e;t++)for(let i=0;i<4;i++){let a=Math.min(p-1,t*2+1),o=Math.min(m-1,r*2+1);n[(r*e+t)*4+i]=(d[(r*2*p+t*2)*4+i]+d[(r*2*p+a)*4+i]+d[(o*p+t*2)*4+i]+d[(o*p+a)*4+i])/4}d=n,p=e,m=t;let r=n.slice();if(p>3){let e=.5,t=4;for(let r=0;r<9;r++){let r=(e+t)/2;c(n,r)<l?e=r:t=r}for(let e=3;e<r.length;e+=4)r[e]=Math.min(255,r[e]*t)}u.push({data:r,width:p,height:m})}let h=new za(a,r,i,f);return h.mipmaps=u,h.generateMipmaps=!1,h.minFilter=s,h.magFilter=o,h.colorSpace=b,h.anisotropy=4,h.needsUpdate=!0,h}const Ud=(e,t,n)=>{let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`)),r},Wd=e=>`rgb(${e|0},${e|0},${e|0})`;function Gd(){let e=Ec(404),t=1024;return Hd(Ud(t,t,t=>{let n=(e,n,r,i,a,o)=>{t.save(),t.translate(e,n),t.rotate(r);for(let e of[-1,1])t.fillStyle=Wd(o+e*13),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(i*.18,e*a*1.25,i*.62,e*a*1.05,i,0),t.fill();t.strokeStyle=Wd(Math.min(255,o+34)),t.lineWidth=1.1,t.beginPath(),t.moveTo(-i*.22,0),t.lineTo(i*.86,0),t.stroke(),t.restore()},r=(r,i,a,o,s,c,l,u=2.6)=>{let d=0,f=0,p=(e()-.5)*.006,m=[[r,i,a]];for(;d<o;)r+=Math.cos(a)*l,i+=Math.sin(a)*l,a+=p*l+(e()-.5)*.1,d+=l,m.push([r,i,a]);t.strokeStyle=Wd(98),t.lineCap=`round`;for(let e=1;e<m.length;e++)t.lineWidth=Math.max(1.1,u*(1-e/m.length*.7)),t.beginPath(),t.moveTo(m[e-1][0],m[e-1][1]),t.lineTo(m[e][0],m[e][1]),t.stroke();return()=>{m.forEach(([t,r,i],a)=>{if(a<1)return;let o=f++%2?1:-1,l=s*(.72+e()*.45);n(t,r,i+o*(.55+e()*.6),l,l*c*(.8+e()*.35),138+e()*88),e()>.45&&n(t,r,i-o*(.4+e()*.8),l*.85,l*c*.85,130+e()*80)});let[t,r,i]=m[m.length-1];n(t,r,i,s,s*c,205)}};for(let[n,i,a,o,s]of[[0,14,33,.28,12],[512,16,25,.4,10]]){t.save(),t.beginPath(),t.rect(n+8,8,496,496),t.clip();let c=[];for(let t=0;t<i;t++){let l=t/i*6.283+e()*.4,u=e()*34,d=118+e()*74;c.push(r(n+256+Math.cos(l)*u,256+Math.sin(l)*u,l+(e()-.5)*.5,d,a,o,s)),t%2&&c.push(r(n+256+Math.cos(l)*80,256+Math.sin(l)*80,l+(e()>.5?.8:-.8),84,a,o,s,2))}c.forEach(e=>e()),t.restore()}t.save(),t.translate(6,768),t.lineCap=`round`;let i=(n,r,i,a,o)=>{t.strokeStyle=Wd(105),t.lineWidth=o,t.beginPath(),t.moveTo(n,r),t.lineTo(n+Math.cos(i)*a,r+Math.sin(i)*a),t.stroke();for(let o=0;o<a;o+=3.2)for(let a of[-1,1]){let s=i+a*(.75+e()*.4),c=13+e()*10;t.strokeStyle=Wd(140+e()*105),t.lineWidth=2.4,t.beginPath(),t.moveTo(n+Math.cos(i)*o,r+Math.sin(i)*o),t.lineTo(n+Math.cos(i)*o+Math.cos(s)*c,r+Math.sin(i)*o+Math.sin(s)*c),t.stroke()}};for(let t=20;t<430;t+=23)for(let n of[-1,1])i(t,0,n*(.72+e()*.2),Math.min(200,(470-t)*.52+14)*(.8+e()*.25),4);i(0,0,0,470,7),t.restore();{t.save(),t.beginPath(),t.rect(520,530,480,476),t.clip();let n=[r(522,768,0,430,25,.34,12,4)];for(let t=60;t<410;t+=38)for(let i of[-1,1])n.push(r(522+t,768,i*(.7+e()*.25),Math.min(190,(460-t)*.56),25,.34,10,2.2));n.reverse().forEach(e=>e()),t.restore()}t.fillStyle=Wd(235),t.fillRect(1008,1008,16,16)}),165,.42)}const Kd={a:[.01,.01,.49,.49],b:[.51,.01,.99,.49],bough:[.006,.53,.49,.97],sprig:[.508,.52,.976,.982],bark:[.9925,.9925]};var qd=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.b=[]}tri(e,t,n,r,i){for(let a=0;a<3;a++)this.p.push(e[a].x,e[a].y,e[a].z),this.n.push(t[a].x,t[a].y,t[a].z),this.u.push(...n[a]),this.c.push(r[a].r,r[a].g,r[a].b),i?this.b.push(...i[a]):this.b.push(0,0,0,0)}card(e,t,n,r,i,a){let o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>e.clone().addScaledVector(t,r).addScaledVector(n,i)),s=o.map(i),c=o.map(a),l=[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];for(let e of[[0,1,2],[0,2,3]])this.tri(e.map(e=>o[e]),e.map(e=>s[e]),e.map(e=>l[e]),e.map(e=>c[e]))}tube(e,t,n,r,i,a=0,o=0){let s=e.length,c=e.map((t,n)=>e[Math.min(s-1,n+1)].clone().sub(e[Math.max(0,n-1)]).normalize()),l=[],u=[Kd.bark,Kd.bark,Kd.bark],d=[n,n,n],f=new V(1,0,.01).cross(c[0]).normalize(),p=o*3,m=Math.max(1,Math.round(Math.max(...t)*6.28*8/.55));for(let n=0;n<s;n++){f.addScaledVector(c[n],-f.dot(c[n])).normalize();let s=c[n].clone().cross(f);n&&(p+=e[n].distanceTo(e[n-1])*8);let u=a*Math.exp(-Math.max(0,e[n].y)/.028);l.push(Array.from({length:r+1},(l,d)=>{let h=d%r/r*6.2832,g=f.clone().multiplyScalar(Math.cos(h)).addScaledVector(s,Math.sin(h)),_=t[n]*(1+u*(.75+.6*Math.cos(h*4+o))+(a?.07*Math.sin(h*3+p*1.7+o):0));return{p:e[n].clone().addScaledVector(g,_),n:g.clone().addScaledVector(c[n],u*.5).normalize(),b:[d/r*m+o,p/1.1,e[n].y*8,i]}}))}for(let e=1;e<s;e++)for(let t=0;t<r;t++){let n=l[e-1][t],r=l[e-1][t+1],i=l[e][t+1],a=l[e][t];for(let e of[[n,r,i],[n,i,a]])this.tri(e.map(e=>e.p),e.map(e=>e.n),u,d,e.map(e=>e.b))}}geo(){let e=new un;return e.setAttribute(`position`,new G(this.p,3)),e.setAttribute(`normal`,new G(this.n,3)),e.setAttribute(`uv`,new G(this.u,2)),e.setAttribute(`color`,new G(this.c,3)),e.setAttribute(`bk`,new G(this.b,4)),e}};const Jd=(e,t,n)=>new V(e,t,n),Yd=(e,t,n)=>Math.min(n,Math.max(t,e)),Xd=e=>{let t=e()*2-1,n=e()*6.2832,r=Math.sqrt(1-t*t);return Jd(Math.cos(n)*r,t,Math.sin(n)*r)},Zd={maple:{y:.62,w:.27,h:.27,n:13,s:.155,k:82,q:.056,uv:`a`,cols:[`#8aa052`,`#799349`,`#6b8843`],bark:`#8a7965`,kind:1,trunk:.025,split:.24},poplar:{y:.6,w:.155,h:.33,n:12,s:.125,k:78,q:.047,uv:`b`,cols:[`#93a45a`,`#84984e`,`#748b48`],bark:`#a5a48c`,kind:2,trunk:.019,split:.34},spread:{y:.64,w:.33,h:.22,n:14,s:.15,k:78,q:.054,uv:`b`,cols:[`#7d964b`,`#6f8a43`,`#627f3e`],bark:`#7d6d5a`,kind:1,trunk:.03,split:.17},bush:{y:.5,w:.3,h:.27,n:8,s:.24,k:40,q:.105,uv:`b`,cols:[`#879a4e`,`#768b45`,`#6a7f40`],bark:`#7d6d5a`,kind:1,split:.03}};function Qd(e,t){let n=Ec(e),r=Ec(e*31+7),i=new qd,a=Jd(0,t.y,0),o=new W(t.bark),s=[],c=e=>(r()-.5)*e,l=(e,t,n,r)=>Array.from({length:r+1},(i,a)=>{let o=a/r;return e.clone().multiplyScalar((1-o)*(1-o)).addScaledVector(t,2*o*(1-o)).addScaledVector(n,o*o)});for(let e=0;e<t.n;e++){let r=e*2.4+n()*.7,i=(e+.5)/t.n*2-1,a=Math.sqrt(1-i*i*.8);s.push({c:Jd(Math.cos(r)*a*t.w*(.55+n()*.45),t.y+i*t.h*.82,Math.sin(r)*a*t.w*(.55+n()*.45)),s:t.s*(.75+n()*.5)*(i>.6?.85:1),col:new W(t.cols[e%3]).multiplyScalar(.93+n()*.14)})}if(t.split>.1){let e=t.y+t.h*.62,n=[-.06,0,.012,.03,.06,.11,.18,.27,.38,.5,.64,.8,1].map(t=>t<.1?t:.1+(e-.1)*(t-.1)/.9),a=[c(6),c(6),c(.05),c(.05)],u=e=>Jd(Math.sin(e*7+a[0])*.011+a[2]*e-Math.sin(a[0])*.011,e,Math.sin(e*6+a[1])*.011+a[3]*e-Math.sin(a[1])*.011),d=n=>t.trunk*(.1+.9*Yd(1-Math.max(0,n)/e,0,1)**.75);i.tube(n.map(u),n.map(d),o,t.far?6:11,t.kind,.75,1+r()*5),s.forEach((n,a)=>{let s=Math.hypot(n.c.x,n.c.z),f=Yd(n.c.y-s*(.75+r()*.5)-.05,t.split*(.92+r()*.3),e*.93),p=u(f),m=d(f),h=p.clone().lerp(n.c,.5);h.y-=(n.c.y-f)*.16,h.x+=c(.05),h.z+=c(.05);let g=n.c.clone().lerp(p,-.12),_=l(p,h,g,t.far?2:5),v=m*(.42+r()*.2);i.tube(_,_.map((e,t)=>v*(1-.82*t/(_.length-1))*(t?1:1.35)),o,t.far?4:6,t.kind,0,r()*5);for(let e=0;e<5;e++){let a=_[Math.min(_.length-1,2+e%4)],s=Xd(r);s.y=s.y*.6+.25;let c=n.c.clone().addScaledVector(s,n.s*.85),l=a.clone().lerp(c,.5);l.y-=.012,t.far||i.tube([a,l,c],[v*.3,v*.2,6e-4],o,3,t.kind,0,r()*5)}})}else for(let e of s)for(let n=0;n<3;n++){let n=Jd(c(.16),-.04,c(.16)),a=e.c.clone().addScaledVector(Xd(r),e.s*.6),s=n.clone().lerp(a,.5);s.y+=.07,i.tube(l(n,s,a,t.far?1:3),t.far?[.013,.003]:[.014,.01,.007,.002],o,4,t.kind,0,r()*5)}let u=t.y-t.h-t.s;for(let e of s)for(let r=0;r<t.k;r++){let o=r<t.k*.2,s=Xd(n);s.y<-.5&&n()>.55&&(s.y*=-1);let c=e.c.clone().addScaledVector(s,e.s*(o?.4:.72+n()*.36));c.y=Math.max(c.y,.05);let l=s.clone().multiplyScalar(.9).add(Xd(n)).normalize(),d=Jd(l.z,0,-l.x).normalize(),f=l.clone().cross(d).normalize(),p=n()*6.28,m=t.q*(.75+n()*.55),h=.88+n()*.24,g=!o&&r%4==0,_=d.clone().multiplyScalar(Math.cos(p)).addScaledVector(f,Math.sin(p)).multiplyScalar(m),v=d.clone().multiplyScalar(-Math.sin(p)).addScaledVector(f,Math.cos(p)).multiplyScalar(m);g&&(_=s.clone().add(Jd(0,-.25,0)).addScaledVector(Xd(n),.5).normalize(),v=_.clone().cross(Xd(n)).normalize().multiplyScalar(m),_.multiplyScalar(m),c.addScaledVector(_,.35)),i.card(c,_,v,Kd[g?`sprig`:t.uv],n=>n.clone().sub(e.c).multiplyScalar(1.1/e.s).add(n.clone().sub(a).multiplyScalar(.8/t.h)).add(Jd(0,.35,0)).normalize(),n=>{let r=Yd(n.distanceTo(e.c)/e.s,0,1.1),i=Yd((n.y-u)/(2*(t.h+t.s)),0,1),a=Yd((n.y-e.c.y)/e.s*.5+.5,0,1);return e.col.clone().multiplyScalar(h*(.6+.36*r+.2*i+.2*a))})}return i.geo()}function $d(e,t){let n=Ec(e),r=new qd,i=new W(`#75624f`),a=[-.05,0,.015,.04,.1,.3,.6,.97];r.tube(a.map(e=>Jd(0,e,0)),a.map(e=>.021*(1-Math.max(0,e))+.0015),i,t?5:9,1,.5,e);for(let e=0;e<24;e++){let t=e/23,i=.1+t*.86,a=.215*(1-t)**.82+.014,o=Math.round(10-t*5);for(let s=0;s<o;s++){let c=s/o*6.2832+e*1.9+n()*.4,l=a*(.8+n()*.35),u=.12+(1-t)*.34+n()*.12,d=Jd(Math.cos(c)*Math.cos(u),-Math.sin(u),Math.sin(c)*Math.cos(u)),f=Jd(-Math.sin(c),0,Math.cos(c)),p=Jd(0,i+l*.12,0).addScaledVector(d,l*.5),m=new W([`#5b7450`,`#4f6a49`,`#668059`][n()*3|0]),h=e=>m.clone().multiplyScalar(.36+.62*Yd(Math.hypot(e.x,e.z)/a,0,1)+.16*t),g=e=>Jd(e.x,.32*a+.05,e.z).normalize();for(let e of[.25,-.95])r.card(p,d.clone().multiplyScalar(l*.52),f.clone().multiplyScalar(Math.cos(e)).addScaledVector(Jd(0,1,0),Math.sin(e)).multiplyScalar(l*.36),Kd.bough,g,h)}}return r.geo()}const ef=(e,t)=>(e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,K.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`)),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 fc = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); diffuseColor.a *= smoothstep(.06, .34, abs(dot(fc, normalize(vViewPosition))));`))},e.customProgramCacheKey=()=>t?`leaf`:`blade`,e);function tf(){let e=/* @__PURE__ */ new Uint8Array(1048576),t=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1274126177);return r=Math.imul(r^r>>>13,1103515245),((r^r>>>16)>>>0)/4294967296},r=(e,t,n)=>(n=Yd((n-e)/(t-e),0,1),n*n*(3-2*n)),i=(e,t)=>(e%t+t)%t,a=(e,n,r,a,o)=>{let s=e*r,c=n*a,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=i(l,r),m=i(l+1,r),h=i(u,a),g=i(u+1,a);return(t(p,h,o)*(1-d)+t(m,h,o)*d)*(1-f)+(t(p,g,o)*(1-d)+t(m,g,o)*d)*f},c=(e,n,r,a,o)=>{let s=e*r,c=n*a,l=Math.floor(s),u=Math.floor(c),d=9,f=9;for(let e=-1;e<2;e++)for(let n=-1;n<2;n++){let p=i(l+e,r),m=i(u+n,a),h=l+e+.1+.8*t(p,m,o)-s,g=u+n+.1+.8*t(p,m,o+1)-c,_=h*h+g*g;_<d?(f=d,d=_):_<f&&(f=_)}return Math.sqrt(f)-Math.sqrt(d)};for(let n=0,o=0;n<512;n++)for(let s=0;s<512;s++){let l=s/512,u=n/512,d=l+.06*(a(l,u,4,6,1)-.5)+.02*(a(l,u,16,24,2)-.5),f=u+.03*(a(l,u,6,6,3)-.5),p=a(l,u,170,190,4),m=a(d,u,110,22,5),h=.65*a(l,u,3,3,6)+.35*a(l,u,9,8,7),g=c(d,f,12,4,10),_=c(d,f,21,13,20),v=r(0,.3,g)*(.6+.2*r(0,.3,_))+.19*m+.07*p,y=0;for(let e=0;e<7;e++){let n=i(l-t(e,1,30)+.5,1)-.5,a=i(u-t(e,2,30)+.5,1)-.5,o=.05+.09*t(e,3,30);y=Math.max(y,1-r(.35,1,Math.hypot(n/o,(a-.012*Math.cos(n/o*1.6))/(.006+.01*t(e,4,30)))))}let b=.84+.08*p+.1*h-.1*r(.6,.8,a(l,u,14,60,8))-.62*y;e[o++]=Yd(v,0,1)*255,e[o++]=Yd(b,0,1)*255,e[o++]=h*255,e[o++]=255}let l=new za(e,512,512,f);return l.wrapS=l.wrapT=n,l.generateMipmaps=!0,l.minFilter=s,l.magFilter=o,l.anisotropy=4,l.needsUpdate=!0,l}const nf=e=>{let t={value:tf()},n=e.onBeforeCompile;return e.onBeforeCompile=e=>{n(e),e.uniforms.barkMap=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 bk; varying vec4 vBk;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBk = bk;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vBk; uniform sampler2D barkMap; float ridge = 0.;`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec4 bark = texture2D(barkMap, vBk.xy);
if (vBk.w > .5) {
  ridge = bark.r; if (vBk.w > 1.5) ridge = mix(bark.g, bark.r * .85, smoothstep(1.7, .2, vBk.z + bark.b * 1.2 - .5)); // poplar is rough only at the foot
  diffuseColor.rgb *= mix(.3, 1.24, ridge) * (.8 + .4 * bark.b); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.86, 1.04, .8), smoothstep(.5, .7, bark.b) * .5); diffuseColor.a = 1.;
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (vBk.w > .5) { vec3 X = dFdx(-vViewPosition), Y = dFdy(-vViewPosition), e = cross(Y, normal), f = cross(normal, X); float D = dot(X, e); vec3 g = sign(D) * (dFdx(ridge) * e + dFdy(ridge) * f) * .022; normal = normalize(abs(D) * normal - g); }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
if (vBk.w < .5) { vec3 sd = directionalLights[0].direction; float thru = pow(max(dot(-normalize(vViewPosition), sd), 0.), 3.), skin = .35 + .65 * abs(dot(fc, sd)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.12, 1.1, .5) * skin * (directLight.color * (.08 + .3 * thru) + directionalLights[0].color * (.046 + .07 * thru)); }
#endif`)},e.customProgramCacheKey=()=>`living`,e},rf=(e,t)=>ef(new bs({side:2,alphaTest:.42,alphaToCoverage:!0,roughness:1,...e}),t),af=e=>({...e,far:!0,k:Math.round(e.k*.24),q:e.q*2}),of=/* @__PURE__ */ new Map,sf=e=>{let t=of.get(e);return t||(t=e.clone(),t.alphaToCoverage=!1,t.onBeforeCompile=e.onBeforeCompile,t.customProgramCacheKey=e.customProgramCacheKey,of.set(e,t),of.set(t,t)),t};function cf(){let e=Gd(),t=Zd;return{mat:nf(rf({map:e,vertexColors:!0,emissive:`#4a5a22`,emissiveIntensity:.06},!0)),plain:t=>rf({map:e,color:t,emissive:t,emissiveIntensity:.38,roughness:.85},!0),leaf:[Qd(11,Zd.maple),Qd(12,Zd.poplar),Qd(13,Zd.spread),Qd(14,Zd.maple),Qd(15,Zd.poplar)],spruce:[$d(21),$d(22)],bush:[Qd(31,Zd.bush),Qd(32,Zd.bush)],far:{leaf:[Qd(11,af(t.maple)),Qd(12,af(t.poplar)),Qd(13,af(t.spread)),Qd(14,af(t.maple)),Qd(15,af(t.poplar))],spruce:[$d(21,!0),$d(22,!0)],bush:[Qd(31,af(t.bush)),Qd(32,af(t.bush))]}}}function lf(){let e=Ec(505);return Hd(Ud(512,128,t=>{t.lineCap=`round`;for(let[n,r,i]of[[0,62,0],[256,34,1]])for(let a=0;a<r;a++){let r=n+40+e()*176,a=(i?60+e()*62:38+e()*72)*(1-Math.abs(r-n-128)/260),o=(e()-.5)*52,s=160+e()*80,c=t.createLinearGradient(0,128,0,128-a);c.addColorStop(0,Wd(s*.86)),c.addColorStop(1,Wd(Math.min(255,s*1.1))),t.fillStyle=c;let l=i?2.4:3.6;t.beginPath(),t.moveTo(r-l,128),t.quadraticCurveTo(r-l+o*.3,128-a*.6,r+o,128-a),t.quadraticCurveTo(r+l+o*.3,128-a*.6,r+l,128),t.fill(),i&&e()>.4&&(t.fillStyle=Wd(225),t.beginPath(),t.ellipse(r+o,131-a,2.6,7,o*.012,0,7),t.fill())}}),190,.4)}function uf(e){let t=[],n=[],r=[],i=[];for(let a=0;a<3;a++){let o=a*Math.PI/3,s=Math.cos(o)*.5,c=Math.sin(o)*.5,l=a*4,u=e?.5:0;t.push(-s,0,-c,s,0,c,s,1,c,-s,1,-c);for(let e=0;e<4;e++)n.push(0,1,0);r.push(u+.02,.99,u+.48,.99,u+.48,.01,u+.02,.01),i.push(l,l+1,l+2,l,l+2,l+3)}let a=new un;return a.setAttribute(`position`,new G(t,3)),a.setAttribute(`normal`,new G(n,3)),a.setAttribute(`uv`,new G(r,2)),a.setIndex(i),a}function df(e){let t=rf({map:lf()});t.alphaTest=.4;let n=[uf(0),uf(1)],r=new wa,i=new U,a=new Ee,o=new ut,s=new W,c=new V,l=new V,u=(e,n)=>{let i=new Ja(e,t,n);return i.setColorAt(0,s),i.count=0,i.receiveShadow=!0,r.add(i),i},d=(t,n,r,u,d,f)=>{o.set((f()-.5)*.2,f()*6.28,(f()-.5)*.2),i.compose(c.set(n,e.height(n,r)-.02,-r),a.setFromEuler(o),l.set(d,u,d)),t.setMatrixAt(t.count,i),e.colour(n,r,s),t.setColorAt(t.count++,s.multiplyScalar(1.6+f()*.4))},f=Ec(8),p=e.board,m=/* @__PURE__ */ new Map,h={0:0,1:0},g={0:52e3,1:9e3};for(let t=0;t<9e4&&h[0]<g[0];t++){let t=p.x0+.5+f()*(p.x1-p.x0-1),n=p.y0+.5+f()*(p.y1-p.y0-1),r=e.open(t,n);if(!r)continue;let i=+(r>.3&&h[1]<g[1]&&f()>.55),a=i+`,`+Math.floor(t/46)+`,`+Math.floor(n/46);h[i]++,m.has(a)||m.set(a,[]),m.get(a).push(t,n,i?r*(1.1+f()*.7):r*(.7+f()*.6),i?.45+f()*.35:.4+f()*.4)}let _=[];for(let[e,t]of m){let r=u(n[+e[0]],t.length/4);for(let e=0;e<t.length;e+=4)d(r,t[e],t[e+1],t[e+2],t[e+3],f);r.computeBoundingSphere(),r.frustumCulled=!0,_.push([r,r.count])}let v=.36,y=16*v,b={value:new I},x=rf({map:t.map}),S=x.onBeforeCompile;x.alphaTest=.4,x.onBeforeCompile=e=>{S(e),e.uniforms.at=b,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec2 at;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\ntransformed.y *= clamp((${22.439999999999998.toFixed(2)} - distance(instanceMatrix[3].xz, at)) / 6., 0., 1.);`)},x.customProgramCacheKey=()=>`near`;let C=e=>(e%9+9)%9,w=Array.from({length:81},()=>{let e=u(n[0],256);return e.material=x,e.visible=!1,e.frustumCulled=!0,e.boundingSphere=new Ke(new V,5.2896),e}),T=(t,n,r)=>{t.I=n,t.J=r,t.count=0;for(let i=n*16;i<n*16+16;i++)for(let n=r*16;n<r*16+16;n++){let r=Ec(i*7919^n*104729),a=(i+r())*v,o=(n+r())*v;if(a<p.x0+.5||a>p.x1-.5||o<p.y0+.5||o>p.y1-.5)continue;let s=e.open(a,o);s&&d(t,a,o,s*(.6+r()*.7),.34+r()*.3,r)}let i=(n+.5)*y,a=(r+.5)*y;t.boundingSphere.center.set(i,e.height(i,a),-a),t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0};return{group:r,thin(e){for(let[t,n]of _)t.count=Math.ceil(n*Math.min(1,Math.max(.4,1.25-e.distanceTo(t.boundingSphere.center)/230)))},follow(e,t,n){if(!e){for(let e of w)e.visible=!1;return!1}b.value.set(t,-n);let r=Math.floor(t/y),i=Math.floor(n/y),a=[];for(let e=r-4;e<=r+4;e++)for(let r=i-4;r<=i+4;r++){let i=w[C(r)*9+C(e)];i.I===e&&i.J===r?i.visible=i.count>0:(i.visible=!1,a.push([Math.hypot((e+.5)*y-t,(r+.5)*y-n),i,e,r]))}if(!a.length)return!1;a.sort((e,t)=>e[0]-t[0]);for(let[,e,t,n]of a.length>24?a:a.slice(0,1))T(e,t,n),e.visible=e.count>0;return a.length>1}}}const ff=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++)n[i][1]>t!=n[a][1]>t&&e<(n[a][0]-n[i][0])*(t-n[i][1])/(n[a][1]-n[i][1])+n[i][0]&&(r=!r);return r};function pf(){let e=Ec(51),t=[],n=[...tu.doc,...tu.part],r=(e,r,i,a,o)=>{od(e,r,1.2)||ad(e,r,.8)||n.some(t=>Math.hypot(t[0]-e,t[1]-r)<1.5)||t.push({x:e,y:r,h:i,kind:a,tag:o})},i=(t,n,i,a,o,s)=>{let c=t.map(e=>e[0]),l=t.map(e=>e[1]);for(let u=Math.min(...c);u<Math.max(...c);u+=n)for(let c=Math.min(...l);c<Math.max(...l);c+=n){let l=u+(e()-.5)*n*.9,d=c+(e()-.5)*n*.9;ff(l,d,t)&&r(l,d,i+e()*(a-i),o||(e()>.9?`spruce`:`leaf`),s)}},a=(t,n,i,a,o,s,c,l=1)=>{let u=Math.hypot(n[0]-t[0],n[1]-t[1]);for(let d=0;d<=u;d+=i*(.8+e()*.4))r(t[0]+(n[0]-t[0])*d/u+(e()-.5)*l,t[1]+(n[1]-t[1])*d/u+(e()-.5)*l,a+e()*(o-a),s,c)};i([[-50,26],[-38,30],[-20,22],[-4,17],[-6,14],[-24,14],[-36,11],[-48,8]],4.3,6,8.6,null,`part`),i([[-46,-8],[-34,-9],[-26,-15],[-12,-17],[-12,-36],[-30,-40],[-40,-38],[-47,-24]],4.6,5.5,8,null,`part`),i([[-47,92],[-45,74],[-39,73],[-24,76],[-19,80],[-14,88],[-16,97],[-33,101]],3.9,7,10.5,null,`part`),a([0,101],[-46,111],2.5,3,4.6,`bush`,`part`,1.5),a([3,95],[-14,101],2.6,2.2,3.5,`bush`,`part`,1.2),i([[-175,-12],[-152,-12],[-150,-33],[-166,-36],[-176,-26]],4.6,6,9,`leaf`,`part`),a([-190,29],[-146,31],3.6,4.5,7,`leaf`,`part`,2),a([-181,11],[-165,10],4,5,7,`leaf`,`part`,2);for(let[e,t,n]of[[-218,25,8],[-65,74,5],[-79,57,7],[-80,62,6.5],[-95,52,6],[-97,60,6],[-86,66,5],[-91,71,4.5],[-57,101,4],[-65,102,4],[-127,29.5,6],[-68,6,5],[-83,8,4.5]])r(e,t,n,`leaf`,`part`);for(let[t,n]of[[25,24],[25.5,18],[27,30],[24,-14],[31,-16],[40,33],[47,31.5],[55,32],[22,16]])r(t,n,4+e()*2,`leaf`,`part`);a([-89,-52],[-90,-36],3.4,5,7,`leaf`,`part`,2),a([-70,-53],[-68,-36],3.4,5,7.5,`leaf`,`part`,2);for(let[e,t]of[[-23,54],[-41,54],[-43,58]])r(e,t,1.9,`bush`,`part`);a([-240,80],[-208,81],4,2,3.4,`bush`,`guess`,2),a([-232,98],[-208,99],4,2,3.4,`bush`,`guess`,2);for(let t=0;t<70;t++){let t=X.x0+6+e()*170,n=X.y0+6+e()*250;e()>.5&&r(t,n,1.1+e()*1.5,`bush`,`guess`)}let o=e=>{let t=/* @__PURE__ */ new Map;for(let n of e){let e=Math.floor(n.x/80)+`,`+Math.floor(n.y/80);t.has(e)?t.get(e).push(n):t.set(e,[n])}return t.values()},s=cf(),c=new wa,l=new U,u=new Ee,d=new ut,f=new W;for(let n of[`leaf`,`spruce`,`bush`])s[n].forEach((r,i)=>{for(let a of[`part`,`guess`])for(let p of o(t.filter((e,t)=>e.kind===n&&e.tag===a&&t%s[n].length===i))){let t=new Ja(r,s.mat,p.length);p.forEach((r,i)=>{d.set((e()-.5)*.07,e()*6.28,(e()-.5)*.07);let a=r.h*(n===`bush`?1.25:n===`spruce`?1.05:1.12+e()*.3);l.compose(new V(r.x,Uu(r.x,r.y)-.05,-r.y),u.setFromEuler(d),new V(a,r.h*(n===`leaf`?1.1:1),a)),t.setMatrixAt(i,l),t.setColorAt(i,f.setHSL(.17+e()*.12,.22,.8+e()*.14))}),t.castShadow=t.receiveShadow=!0,t.userData.tag=a,t.userData.leafy=!0,t.computeBoundingSphere(),t.userData.lod=[r,s.far[n][i]],c.add(t)}});let p=new ls(.62,1),m=new bs({color:`#93a35c`,roughness:1});{let e=p.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),i=e.getZ(t),a=1+.22*Math.sin(n*9+i*5)*Math.cos(r*8-n*4);e.setXYZ(t,n*a,.48+r*a*.8,i*a)}p.computeVertexNormals()}let h=new wa,g=Ec(83),_={grove:[],under:[],belt:[]};for(let e of md.part){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);for(let r=Math.min(...t);r<Math.max(...t);r+=5.2)for(let t=Math.min(...n);t<Math.max(...n);t+=5.2)ff(r,t,e)&&(_.grove.push([r+g()*5,t+g()*5,6+g()*4.5]),g()>.45&&_.under.push([r+g()*5,t+g()*5,2.6+g()*2]))}for(let[e,t,n,r]of md.belts){let i=Math.hypot(n-e,r-t);for(let a=0;a<i;a+=9+g()*9)_.belt.push([e+(n-e)*a/i+g()*8,t+(r-t)*a/i+g()*8,7+g()*5])}for(let[e,t,n]of[[s.far.leaf[0],_.grove.filter((e,t)=>t%2),`part`],[s.far.leaf[2],_.grove.filter((e,t)=>!(t%2)),`part`],[s.far.bush[1],_.under,`part`],[s.far.bush[0],_.belt.filter(e=>Math.hypot(e[0]+60,e[1]-20)<700),`guess`],[p,_.belt.filter(e=>Math.hypot(e[0]+60,e[1]-20)>=700),`guess`]]){let r=new Ja(e,e===p?m:s.mat,t.length);t.forEach(([e,t,n],i)=>{let a=n*1.25,o=Math.hypot(e+60,t-20);l.compose(new V(e,o>900?-9:Uu(e,t)*(1-Math.max(0,o-400)/500)-9*Math.max(0,o-400)/500,-t),u.setFromEuler(d.set(0,g()*6.28,0)),new V(a,n,a)),r.setMatrixAt(i,l),r.setColorAt(i,f.setHSL(.2+g()*.08,.22,.72+g()*.14))}),r.userData.tag=n,r.userData.leafy=!0,r.receiveShadow=!1,r.computeBoundingSphere(),h.add(r)}return{group:c,away:h,list:t,plain:s.plain}}function mf(e){let t=(t,n,r,i)=>e.in(t,Uu(t,n),-n,r,i),n=Ec(19),r=(...t)=>yd(e,n,...t);r([-61,7],[-61,35.5],`doc`),r([-61,35.5],[-103,34.8],`doc`),r([-27,32],[-47,34],`part`),r([26,33.5],[89,34.5],`guess`,{style:`wire`,c:`#8b7f6c`}),r([31,-20],[89,-20],`guess`,{style:`wire`,c:`#8b7f6c`}),r([89,-20],[89,34.5],`guess`,{style:`wire`,c:`#8b7f6c`}),r([-24,53.2],[-46,53],`part`,{gap:2.1}),r([-46,53],[-46,74],`guess`,{gap:2.4}),wd(e);let i=[[108,51.5],[62,50.8],[22,50.6],[-17,52.6],[-62.5,54],[-101,50.6],[-140,47],[-180,45],[-222,43]],a=[[-49.5,144],[-49.8,112],[-49.5,80],[-49.5,14],[-52,-22],[-53,-58],[-53.5,-94]];i.forEach(([t,n])=>bd(e,t,n,[-17,-62.5,-101].includes(t)?`doc`:`guess`,Math.PI/2)),a.forEach(([t,n])=>bd(e,t,n,`guess`)),bd(e,10,32,`doc`,Math.PI/2),xd(e,[[i,0,1],[a.slice(0,3),1,0],[a.slice(3),1,0]]);for(let[n,r,i,a,o,s,c]of Pl)e.ground=Uu(n,r),e.as(s,()=>t(n,r,i,()=>Ll(e,a,o,c)));e.ground=0,cu(e,Uu),su(e,Uu)}function hf(e){let t=(e,t,n)=>new Ce(e,t,{type:d,...n}),n={format:p,depthBuffer:!1},r=()=>({main:t(4,4,{samples:4,depthTexture:new Or(4,4,l)}),ao:t(4,4,{...n,minFilter:a,magFilter:a}),soft:t(4,4,n),w:0,h:0}),i=r(),o=r(),s=(e,t,n)=>(e.w===t&&e.h===n||(e.w=t,e.h=n,e.main.setSize(t,n),e.ao.setSize(t/2,n/2),e.soft.setSize(t/2,n/2)),e),c=(e,t)=>new kn({vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),u={value:new I},f={value:null},m={value:new U},h={value:new U},g=new I,_=c(`vec2 at(vec2 u){ return clamp(u, .0005, .9995); }
uniform sampler2D D; uniform mat4 inv; vec3 pos(vec2 u){ vec4 p = inv * vec4(vec3(u, texture2D(D, at(u)).r) * 2. - 1., 1.); return p.xyz / p.w; }
varying vec2 v; uniform vec2 size; uniform mat4 proj;
    void main(){ if (texture2D(D, at(v)).r > .99999) { gl_FragColor = vec4(1., 6e4, 0., 1.); return; }
      vec2 px = 1. / size; vec3 P = pos(v), a = pos(v + vec2(px.x, 0.)) - P, b = P - pos(v - vec2(px.x, 0.)), c = pos(v + vec2(0., px.y)) - P, d = P - pos(v - vec2(0., px.y));
      vec3 N = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); float ig = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), sum = 0.;
      for (int k = 0; k < 2; k++) { float R = k == 0 ? .8 : 3.6, sr = clamp(R * proj[1][1] * .5 * size.y / -P.z, 2., 80.), s = 0.;
        for (int i = 0; i < 8; i++) { float t = (float(i) + ig) / 8., an = t * 23. + ig * 6.2832 + float(k); vec2 u = v + vec2(cos(an), sin(an)) * sr * (.08 + t * .92) * px; vec3 w = pos(u) - P; float q = dot(w, w); s += max(0., dot(w, N) - .02 * R - .0006 * -P.z) / (sqrt(q) + .02 * R) * max(0., 1. - q / (R * R)); }
        sum += s / 8. * (k == 0 ? 1.15 : 1.35); }
      gl_FragColor = vec4(clamp(1. - sum, 0., 1.), -P.z, 0., 1.); }`,{D:f,inv:m,proj:h,size:u}),v=c(`vec2 at(vec2 u){ return clamp(u, .0005, .9995); }
varying vec2 v; uniform sampler2D A; uniform vec2 size; void main(){ vec2 c = texture2D(A, at(v)).rg; float s = 0., w = 0., e = 24. / max(4., c.g * .35); for (int x = -2; x < 3; x++) for (int y = -2; y < 3; y++) { vec2 t = texture2D(A, at(v + vec2(x, y) / size)).rg; float k = exp(-abs(t.g - c.g) * e); s += t.r * k; w += k; } gl_FragColor = vec4(s / w, c.g, 0., 1.); }`,{A:{value:null},size:u}),y=c(`vec2 at(vec2 u){ return clamp(u, .0005, .9995); }
uniform sampler2D D; uniform mat4 inv; vec3 pos(vec2 u){ vec4 p = inv * vec4(vec3(u, texture2D(D, at(u)).r) * 2. - 1., 1.); return p.xyz / p.w; }
varying vec2 v; uniform sampler2D C, A; uniform vec2 size; uniform float on; void main(){ vec3 c = texture2D(C, at(v)).rgb; float z = -pos(v).z, s = 1e-4, w = 1e-4, e = 24. / max(4., z * .35); for (int x = 0; x < 2; x++) for (int y = 0; y < 2; y++) { vec2 t = texture2D(A, at(v + (vec2(x, y) - .5) / size)).rg; float k = exp(-abs(t.g - min(z, 6e4)) * e) + 1e-4; s += t.r * k; w += k; } float a = mix(1., s / w, on); gl_FragColor = vec4(c * mix(vec3(.2, .17, .2), vec3(1.), a), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,{D:f,inv:m,size:u,C:{value:null},A:{value:null},on:{value:1}}),b=new Sn(new qn(2,2),_),x=new Fa,S=new An;b.frustumCulled=!1,x.add(b);let C=(t,n)=>{b.material=t,e.setRenderTarget(n),e.render(x,S)};return{plain:!1,strength:y.uniforms.on,still:i,moving:o,resize(){e.getDrawingBufferSize(g)},render(t,n,r=1){r=r<1?Math.round(r*10)/10:1;let a=Math.round(g.x*r/2)*2,c=Math.round(g.y*r/2)*2,{main:l,ao:d,soft:p}=s(r<1?o:i,a,c);u.value.set(a/2,c/2),f.value=l.depthTexture,v.uniforms.A.value=d.texture,y.uniforms.C.value=l.texture,y.uniforms.A.value=p.texture;let b=e.shadowMap.autoUpdate;e.setRenderTarget(l),e.render(t,n),this.info={calls:e.info.render.calls,tris:e.info.render.triangles},m.value.copy(n.projectionMatrixInverse),h.value.copy(n.projectionMatrix),e.shadowMap.autoUpdate=!1,y.uniforms.on.value=+!this.plain,this.plain||(C(_,d),C(v,p)),C(y,null),e.shadowMap.autoUpdate=b}}}function gf(e,t,n,r,i=10){let a=new Hs,o=new Dt,s=e.shadowMap.render.bind(e.shadowMap),c=e.clear;a.castShadow=!0;let l=a.shadow,u=n.shadow;l.mapSize.copy(u.mapSize),l.bias=u.bias,l.normalBias=u.normalBias,l.camera.near=u.camera.near,l.autoUpdate=!1;let d=new U().lookAt(r,new V,new V(0,1,0)),f=new V,p=new V;f.setFromMatrixColumn(d,0),p.setFromMatrixColumn(d,1);let m=[[]],h=0,g=null,_=!0;function v(e,t,n,i){let a=e.target.position.set(t,0,n),o=e.shadow.camera,s=2*i/e.shadow.mapSize.x,c=2*i*.86/e.shadow.mapSize.y,l=a.dot(f),u=a.dot(p);a.addScaledVector(f,Math.round(l/s)*s-l).addScaledVector(p,Math.round(u/c)*c-u),e.position.copy(r).multiplyScalar(i*1.1+90).add(a),e.updateMatrixWorld(),e.target.updateMatrixWorld(),Object.assign(o,{left:-i,right:i,top:i*.86,bottom:-i*.86,far:i*2.2+190}),o.updateProjectionMatrix()}let y=e=>{let t=e.geometry;return(t.index?t.index.count:t.attributes.position.count)*(e.isInstancedMesh?e.count:t.isInstancedBufferGeometry?t.instanceCount:1)};return e.shadowMap.render=(r,i,d)=>{if(s(r,i,d),i!==t||!m)return;o.children=m[h],l.needsUpdate=!0,h&&(e.clear=()=>{});try{s([a],o,d)}finally{e.clear=c,o.children=[]}if(++h<m.length)return;if(m=null,_){_=!1;return}let f=u.map;u.map=l.map,l.map=f,u.matrix.copy(l.matrix),n.position.copy(a.position),n.target.position.copy(a.target.position),n.updateMatrixWorld(),n.target.updateMatrixWorld(),u.camera.copy(l.camera),g&&g()},{get busy(){return!!m&&!_},now(e,t,r){_||(m=null),v(n,e,t,r),u.needsUpdate=!0},stop(){_||(m=null)},size(e){_||(m=null);for(let t of[l,u])t.mapSize.setScalar(e),t.map&&=(t.map.dispose(),null);m||(m=[[]],h=0,_=!0)},later(e,n,r,o){v(a,e,n,r),g=o,h=0;let s=[],c=new Ke,l=a.target.position,u=0;t.traverseVisible(e=>{if(!e.isMesh||!e.castShadow||(e.boundingSphere?c.copy(e.boundingSphere):(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),c.copy(e.geometry.boundingSphere)),c.applyMatrix4(e.matrixWorld),Math.hypot(c.center.x-l.x,c.center.z-l.z)-c.radius>r*1.5))return;let t=y(e);s.push([e,t]),u+=t}),s.sort((e,t)=>t[1]-e[1]);let d=Array.from({length:i},()=>({n:0,m:[]}));for(let[e,t]of s){let n=d.reduce((e,t)=>t.n<e.n?t:e);n.m.push(e),n.n+=t}m=d.filter(e=>e.m.length).map(e=>e.m),m.length||(m=[[]])}}}const _f=[{at:`photo`,name:`Beaumont, about 1948`,text:`This aerial photo was taken from east of the village. Most of the model was measured from it. Where the photos run out, we guessed.`},{at:`church`,name:`St. Vital Church`,text:`The brick church opened on November 14, 1921, and it still stands. It replaced a wooden church that burned in 1918.`},{at:`hermary`,name:`LeBlanc garage`,text:`Nearly new in 1948. Raymond LeBlanc built it in 1947 and sold it two years later.`},{at:`gagnon`,name:`Gagnon house`,text:`Built in 1912 for Ludger and Rose Gagnon, for $1,000. It stood across from the church until 1985.`},{at:`gobeil`,name:`Beaumont Garage`,text:`Built in 1928 by Ernest Klatt. The Gobeil family lived upstairs for 12 years and carried their water and coal up by hand.`},{at:`wmagnan`,name:`Wilfrid Magnan store`,text:`It began as a butcher shop in 1925. By 1948 Maurice Magnan was running it. That the front faced 50 Avenue is our guess.`},{at:`school`,name:`Village school`,text:`Bellevue School replaced it in 1949, so this is how it looked near the end. Its south and west sides are guesses.`},{at:`rw`,name:`Magnan store`,text:`Alcide Magnan rebuilt here after a fire in the winter of 1937. It became the Red & White, but the sign may not have been up yet in 1948.`},{at:`cemetery`,name:`Parish cemetery`,text:`Marked out about 1902 or 1903, and still in use. 33 markers stand where the 1948 photo shows them. Every stone is left blank.`},{at:`end`,name:`That is the village`,text:`Walk the streets, or pick any building to read about it. If you know something we got wrong, each building has a link to tell us.`}];function vf({go:e,start:t,stop:n,walk:r,photo:i}){let a=document.querySelector(`#tour`),o=i?_f:_f.filter(e=>e.at!==`photo`),s=e=>a.querySelector(e),c=-1;function l(t){if(t<0||t>=o.length)return;c=t;let n=o[t],r=t===o.length-1;s(`.count`).textContent=`Stop ${t+1} of ${o.length}`,s(`h2`).textContent=n.name,s(`.say`).textContent=n.text,s(`.back`).disabled=!t,s(`.next`).textContent=r?`Walk the streets`:`Next`,s(`.quit`).textContent=r?`Finish`:`End tour`,e(n.at,t)}let u=e=>{if(c<0)return;let t=o[c].at;c=-1,a.hidden=!0,document.body.classList.remove(`touring`),n(e,t)};return s(`.back`).onclick=()=>l(c-1),s(`.next`).onclick=()=>{c===o.length-1?(u(!0),r()):l(c+1)},s(`.quit`).onclick=()=>u(),addEventListener(`keydown`,e=>{c<0||e.target.matches(`select,input`)||(e.code===`Escape`?u():e.code===`ArrowRight`&&c<o.length-1?l(c+1):e.code===`ArrowLeft`&&l(c-1))}),{get on(){return c>=0},get at(){return c<0?``:o[c].at},count:o.length,show:l,end:u,begin(){t(),a.hidden=!1,document.body.classList.add(`touring`),l(0),s(`.next`).focus({preventScroll:!0})}}}const yf=(e,t)=>e+Math.random()*(t-e);function bf(e,t=e.destination){let n=e.createGain(),r=e.createDynamicsCompressor();n.gain.value=.5,r.threshold.value=-20,r.ratio.value=6,n.connect(r),r.connect(t);let i=e.createBuffer(1,e.sampleRate,e.sampleRate);{let e=i.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let a=(t,r,i,a,o=0)=>{let s=e.createGain(),c=e.createStereoPanner();return c.pan.value=o,s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(r,t+i),s.gain.exponentialRampToValueAtTime(1e-4,t+i+a),s.connect(c),c.connect(n),s},o=(t,n,r,i,o,{to:s,type:c=`sine`,pan:l}={})=>{let u=e.createOscillator();u.type=c,u.frequency.setValueAtTime(n,t),s&&u.frequency.exponentialRampToValueAtTime(s,t+i+o),u.connect(a(t,r,i,o,l)),u.start(t),u.stop(t+i+o+.05)},s=(t,n,r,o,s,c,l,u)=>{let d=e.createBufferSource(),f=e.createBiquadFilter();d.buffer=i,f.type=n,f.frequency.value=r,f.Q.value=o,d.connect(f),f.connect(a(t,s,c,l,u)),d.start(t,yf(0,.6),c+l+.05)};return{S:{bell(e,t=196,n=.1,r=6){for(let[i,a,s]of[[.5,.5,1],[1,1,.8],[1.19,.45,.55],[1.5,.3,.4],[2,.4,.35],[2.74,.16,.18],[3.76,.08,.1]])o(e,t*i*yf(.999,1.001),n*a,.006,r*s);s(e,`bandpass`,2200,1.5,n*.12,.002,.05)},door(e){for(let[t,n]of[[0,2350],[.09,2790],[.2,2350],[.33,2790]])for(let[r,i]of[[1,1],[2.7,.3]])o(e+t,n*r,.022*i*(1-t),.003,.7)},hand(e){for(let t of[0,.26,.52])for(let[n,r]of[[1,1],[2.41,.4],[3.9,.15]])o(e+t,1180*n,.03*r,.003,.5)},clink(e){for(let t of[0,.32]){for(let n of[2100,3370,5200])o(e+t,n*yf(.98,1.02),.016,.002,.16);s(e+t,`highpass`,3e3,.7,.012,.001,.03)}},creak(e){for(let t of[0,.7])for(let n=0;n<9;n++)o(e+t+n*.045,320+n*22+yf(-12,12),.035,.006,.04,{type:`triangle`})},tap(e){s(e,`bandpass`,900,2,.14,.002,.05)},step(e,t){let n=yf(-.12,.12);if(t===`grass`)s(e,`bandpass`,yf(900,1300),.6,.07,.02,.13,n);else if(t===`wood`)o(e,yf(105,130),.09,.003,.09,{to:70,pan:n}),s(e,`bandpass`,600,1,.025,.002,.05,n);else{for(let t=0;t<5;t++)s(e+yf(0,.09),`bandpass`,yf(1500,3800),1.6,yf(.03,.075),.002,yf(.02,.05),n);o(e,85,.035,.004,.07,{pan:n})}},bird(e){let t=yf(-.8,.8),n=yf(.014,.028),r=yf(2500,3900),i=Math.random();if(i<.4)for(let i=0,a=2+yf(0,4)|0;i<a;i++)o(e+i*.17,r,n,.015,.1,{to:r*1.22,pan:t});else if(i<.75)for(let i=0;i<3;i++)o(e+i*.3,r*[1,.84,.93][i],n,.04,.2,{to:r*[.94,.9,.8][i],pan:t});else for(let i=0,a=6+yf(0,6)|0;i<a;i++)o(e+i*.075,r*(i%2?1.1:1),n*.8,.01,.05,{pan:t})}}}}const xf={church:`bell`,school:`hand`,rw:`door`,wmagnan:`door`,demers:`door`,smallstore:`door`,gobeil:`clink`,hermary:`clink`,"u-garage":`clink`,"u-windmill":`creak`,well:`creak`,kiosk:`creak`};let Sf,Cf,wf=!1,Tf,Ef=0;const Df=()=>wf&&Sf&&Sf.state===`running`&&!document.hidden,Of=()=>Sf.currentTime+.02,kf=()=>{clearTimeout(Tf),wf&&(Tf=setTimeout(()=>{Df()&&Cf.S.bird(Of()),kf()},yf(4e3,13e3)))},Af={get on(){return wf},get ctx(){return Sf},set(e){if(wf=e,e&&!Sf){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;Sf=new e,Cf=bf(Sf)}return e?(Sf.resume(),kf()):(clearTimeout(Tf),Sf&&Sf.suspend()),!0},pick(e){Df()&&Cf.S[xf[e]||`tap`](Of())},walk(e,t,n){Ef+=e,Ef>(n?1.5:.8)&&(Ef=0,Df()&&Cf.S.step(Of(),t))}};document.addEventListener(`visibilitychange`,()=>{Sf&&wf&&(document.hidden?Sf.suspend():Sf.resume())});function jf(e,t,n){let r=e=>e*e*e*(e*(6*e-15)+10),i=Math.PI*2;function a(e,t,n,r){for(let n=0;n<3;n++)r[n]=e.t0[n]+(e.t1[n]-e.t0[n])*t;let i=e.a0+e.turn*t,a=e.d0+(e.d1-e.d0)*t,o=Math.sin(Math.PI*t),s=o*e.side;n[0]=r[0]+Math.cos(i)*a+e.nx*s,n[2]=r[2]+Math.sin(i)*a+e.nz*s,n[1]=e.p0[1]+(e.p1[1]-e.p0[1])*t+o*e.lift}let o=(r,i,a,o)=>{let s=0;for(let t of e)r>t[0]-o&&r<t[1]+o&&-a>t[2]-o&&-a<t[3]+o&&i<t[4]+o&&s++;for(let e of t)i<e[3]+1.5&&Math.hypot(r-e[0],-a-e[1])<e[2]+1.5&&s++;return i<n(r,-a)+3&&s++,s};return{at:a,ease:r,plan(e,t,n,r){let s=Math.atan2(e[2]-t[2],e[0]-t[0]),c=((Math.atan2(n[2]-r[2],n[0]-r[0])-s)%i+i*1.5)%i-Math.PI,l=Math.hypot(n[0]-e[0],n[2]-e[2])||1,u={p0:e,t0:t,p1:n,t1:r,a0:s,d0:Math.hypot(e[0]-t[0],e[2]-t[2]),d1:Math.hypot(n[0]-r[0],n[2]-r[2]),nx:-(n[2]-e[2])/l,nz:(n[0]-e[0])/l},d=[0,0,0],f=[0,0,0],p=null;for(let e of Math.abs(c)>2?[c,c-Math.sign(c)*i]:[c])for(let t of[0,14,-14,28,-28,45,-45,65,-65])for(let n of[3,9,16,26,38]){let r={...u,turn:e,side:t,lift:n},i=0,s=0,c=0,l=null,m=null;for(let e=0;e<=60;e++){a(r,e/60,d,f),i+=o(d[0],d[1],d[2],e<3||e>57?0:5);let t=f[0]-d[0],n=f[1]-d[1],u=f[2]-d[2],p=Math.hypot(t,n,u),h=[t/p,n/p,u/p];l&&(s=Math.max(s,Math.acos(Math.min(1,h[0]*l[0]+h[1]*l[1]+h[2]*l[2]))*60),c+=Math.hypot(d[0]-m[0],d[1]-m[1],d[2]-m[2])),l=h,m=[...d]}let h=i*1e3+s*30+c*.25+Math.abs(t)*.15+n*.4;(!p||h<p.cost)&&(p={...r,cost:h,hits:i,spin:s,len:c})}return p.secs=Math.max(3.2,Math.min(9,Math.max(p.len/30,p.spin*1.875/.5))),p}}}const Mf=`hi@evangreenhough.com`,Z=e=>document.querySelector(e),Nf=Z(`#view`),Pf=new Na({canvas:Nf,antialias:!1,preserveDrawingBuffer:new URLSearchParams(location.search).has(`shot`)});Pf.setPixelRatio(Math.min(devicePixelRatio,innerWidth<761?1.5:2));const Ff=hf(Pf);Pf.shadowMap.enabled=!0,Pf.shadowMap.type=2,Pf.toneMapping=4,Pf.toneMappingExposure=.92;const If=new Fa,Q=new Pn(38,1,.3,7e3),Lf={seen:new V(1e6,0,0)};Hu(await(await fetch(`terrain.json?v=7872060728`)).json());{let e=document.createElement(`canvas`);e.width=2048,e.height=1024;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,1024);n.addColorStop(0,`#3f78ab`),n.addColorStop(.28,`#6fa3c8`),n.addColorStop(.42,`#b3cfdc`),n.addColorStop(.48,`#e2e4d8`),n.addColorStop(.5,`#e6e0cc`),n.addColorStop(.515,`#8b8a79`),n.addColorStop(1,`#5e5a50`),t.fillStyle=n,t.fillRect(0,0,2048,1024);let r=5,i=()=>(r=r*16807%2147483647)/2147483647;for(let e=0;e<46;e++){let e=i()*2048,n=230+i()*210,r=60+i()*170;for(let a=0;a<26;a++){t.globalAlpha=.07,t.fillStyle=a%3?`#fbf8ee`:`#e8e6de`;let o=[e+(i()-.5)*r*1.6,n+(i()-.6)*r*.2,r*(.2+i()*.3),r*(.05+i()*.09)];for(let e of[-2048,0,2048])t.beginPath(),t.ellipse(o[0]+e,o[1],o[2],o[3],0,0,7),t.fill()}}let a=new Xa(e);a.mapping=303,a.colorSpace=b,If.background=a,If.backgroundRotation.y=.6,If.environment=new hr(Pf).fromEquirectangular(a).texture,If.environmentIntensity=.5;let o=document.createElement(`canvas`);o.width=2048,o.height=1024;let s=o.getContext(`2d`);s.drawImage(e,0,0);let c=s.createLinearGradient(0,330,0,508);c.addColorStop(0,`#6fa6cbb0`),c.addColorStop(.85,`#86b5d1b8`),c.addColorStop(1,`#c4d6d600`),s.fillStyle=c,s.fillRect(0,330,2048,178);let l=s.createLinearGradient(0,488,0,512);l.addColorStop(0,`#dcdccb00`),l.addColorStop(1,`#dcdccb`),s.fillStyle=l,s.fillRect(0,488,2048,24),s.fillStyle=`#dcdccb`,s.fillRect(0,512,2048,512);let u=new Xa(o);u.mapping=303,u.colorSpace=b,If.background=u}const Rf=new Hs(`#ffd7a1`,4.3),zf=new V(-.62,.62,.55).normalize();Rf.castShadow=!0,Rf.shadow.mapSize.setScalar(innerWidth<761?2048:4096),Rf.shadow.camera.near=20,Rf.shadow.bias=-4e-4,Rf.shadow.normalBias=.12,Rf.shadow.autoUpdate=!0,If.add(Rf,Rf.target,new Is(`#b9d3ee`,`#8a8258`,.85));const Bf=gf(Pf,If,Rf,zf);function Vf(e,t,n){Bf.now(e,t,n),Lf.aim=[e,t,n]}Vf(-60,-20,226);const Hf=If.fog=new Pa(`#dcdccb`,520,4200),Uf=_d(Vd());If.add(Uf.group);const Wf=gd();If.add(Wf);const Gf=Bd(),Kf=new Ac,qf=[];{let e=new wa,t=new qn;for(let n of Gf.values())e.add(new Sn(t,n));If.add(e),Pf.setRenderTarget(Ff.still.main),Pf.compile(If,Q),Pf.setRenderTarget(null),If.remove(e)}for(let e of Su){let[t,n]=wu(e.box),r=e.box[1]-e.box[0],i=e.box[3]-e.box[2];Kf.ground=e.z,Kf.in(t===void 0?0:t,e.z,-n,0,()=>e.make?e.make(Kf):bl(Kf,{...e.spec,w:r,d:i}));let a=e.id===`church`?15.8:e.top||e.spec.h+(e.spec.rise||0)+.4,o=new Sn(new wn(r+.6,a,i+.6));o.position.set(t,e.z+a/2,-n),o.visible=!1,o.userData.id=e.id,o.updateMatrixWorld(),qf.push(o),e.topY=e.z+a}{let e=new Sn(new wn(5.8,32,5.8));e.position.set(-21.7,16,0),e.userData.id=`church`,e.updateMatrixWorld(),qf.push(e)}{let e=new Sn(new wn(64,1.6,53));e.position.set(56.6,.4+Uu(56,6),-6.5),e.userData.id=`cemetery`,e.updateMatrixWorld(),qf.push(e)}Kf.ground=0,mf(Kf);const Jf=Kf.meshes(Gf),Yf=pf(),Xf=df({board:X,height:Uu,open:Qu,colour:ed}),Zf=Xf.group;Jf.forEach(e=>If.add(e)),If.add(Yf.group,Yf.away,Zf);const Qf={doc:`#e9e2cf`,part:`#e39a2d`,guess:`#3d6fc4`},$f={};for(let e in Qf)$f[e]=new bs({color:Qf[e],roughness:.8});const ep={};for(let e in Qf)ep[e]=Yf.plain(Qf[e]);const tp=[...Jf,...Yf.group.children,...Yf.away.children];tp.forEach(e=>e.userData.own=e.material);const np=e=>{let t=e.userData.own.clone(),n=new W(Qf[e.userData.tag]);return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>\ndiffuseColor.rgb = vec3(${n.toArray().map(e=>e.toFixed(3))});`)},t.customProgramCacheKey=()=>`sign-`+e.userData.tag,t};for(let e of Jf)e.userData.mat.startsWith(`sign:`)&&(e.userData.plain=np(e));const rp=new bs({color:`#8d9484`,roughness:1}),ip=Uf.mesh.material,ap=Wf.children.map(e=>e.material);function op(){rm(!1);let e=Z(`#evidence`).checked,t=e&&Z(`#hideguess`).checked;Z(`#legend`).hidden=!e;for(let n of tp)n.material=e?n.userData.plain||(n.userData.leafy?ep:$f)[n.userData.tag]:n.userData.own,n.visible=!(t&&n.userData.tag===`guess`);Uf.mesh.material=e?rp:ip,Wf.children.forEach((t,n)=>{t.material=e?rp:ap[n]}),Zf.visible=!e&&!pm,e&&innerWidth<760&&Bp(),sm()}Z(`#evidence`).onchange=Z(`#hideguess`).onchange=op;const sp=new pc(Q,Nf);sp.enableDamping=!0,sp.dampingFactor=.08,sp.maxPolarAngle=1.5,sp.minDistance=8,sp.maxDistance=560,sp.zoomSpeed=.8,sp.screenSpacePanning=!1;const cp=innerWidth<innerHeight?[[178,104,150],[-62,4,-22]]:[[146,66,94],[-58,3,-20]];let lp=`orbit`,$=null,up={yaw:0,pitch:0},dp=null;const fp={},pp=matchMedia(`(prefers-reduced-motion: reduce)`).matches;function mp(e,t,n=38,r){Z(`#tag`).hidden=!0,$={p0:Q.position.clone(),t0:sp.target.clone(),p1:new V(...e),t1:new V(...t),f0:Q.fov,f1:n,k:pp||r?1:0,s:1.3},sm()}let hp=null,gp=1/60;function _p(e,t,n,r,i,a){hp||=jf([...Su.map(e=>[...e.box,e.topY]),Hp],Yf.list.map(e=>[e.x,e.y,e.h*.42,e.h*1.05+Uu(e.x,e.y)]),Uu);let o=hp.plan(Q.position.toArray(),sp.target.toArray(),e,t);vm=Math.min(vm,_m+.1),$={r:o,u0:Q.up.clone(),u1:n||new V(0,1,0),p1:new V(...e),t1:new V(...t),f0:Q.fov,f1:r,l0:am,k:+!!pp,s:a?Math.max(1.6,o.secs*.5):o.secs,then:i},sp.enabled=!1,sm()}const vp=matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>0&&innerWidth<761,yp=vp?{orbit:`Drag to look around. Pinch to zoom. Tap a building to read about it.`,walk:`Drag to look. Hold the arrows to walk.`}:{orbit:`Drag to look around. Scroll to zoom. Click a building to read about it.`,walk:`Drag to look. Walk with W A S D or the arrow keys. Hold Shift to go faster.`};Z(`#hint`).textContent=yp.orbit;function bp(){Hf.near=lp===`walk`?260:dp?1100:520,Hf.far=lp===`walk`?3e3:dp?7e3:4200}function xp(e){if(e!==`orbit`&&e!==`walk`)return;let t=lp;lp=e,dp&&(dp=null,Ep.show(!1)),Z(`#photos`).value=``,Q.up.set(0,1,0),Z(`#tag`).hidden=!0,document.querySelectorAll(`[data-view]`).forEach(t=>t.setAttribute(`aria-pressed`,t.dataset.view===e)),sp.enabled=e===`orbit`,Z(`#hint`).textContent=yp[e],Z(`#pad`).hidden=!(e===`walk`&&vp),e===`walk`&&t!==`walk`&&($=null,Q.fov=62,Q.position.set(-60,Uu(-60,.5)+1.7,-.5),up={yaw:-1.57,pitch:.15},Bp(),Nf.focus(),Op()),bp(),e===`orbit`&&t===`walk`&&mp(...cp),sm()}document.querySelectorAll(`[data-view]`).forEach(e=>e.onclick=()=>xp(e.dataset.view));const Sp={48:[186.11,184.33,89.88,-2.08,.33,-.06,1127.9,719,541],55:[-323.95,-392.88,133.76,.7,.24,.01,11063.7*1193/1500,1193,961],67:[484.97,-796.72,313.85,-.63,.3,.06,8730.6,2983,2134]};function Cp(e){let[t,n,r,i,a,o,s,c,l]=Sp[e],u=new V(Math.sin(i)*Math.cos(a),-Math.sin(a),-Math.cos(i)*Math.cos(a)),d=new V(Math.cos(i),0,Math.sin(i)),f=d.clone().cross(u),p=d.clone().multiplyScalar(-Math.sin(o)).addScaledVector(f,Math.cos(o)),m=r/-u.y;return{p:[t,r,-n],t:[t+u.x*m,0,-n+u.z*m],F:u,up:p,v:2*Math.atan(l/2/s),asp:c/l}}const wp=({v:e,asp:t})=>2*Math.atan(Math.tan(e/2)*Math.max(1,t/(innerWidth/innerHeight)))*180/Math.PI;function Tp(e){lp!==`orbit`&&xp(`orbit`),$=null,sp.enabled=!1,dp=e,Z(`#photos`).value=e,Z(`#tag`).hidden=!0;let t=Cp(e);Q.position.set(...t.p),Q.up.copy(t.up),Q.lookAt(Q.position.clone().add(t.F)),Lf.ph=t,bp(),Op(),Bp(),Ep.show(e===`48`&&!0),sm()}const Ep=(()=>{let e=Z(`#fade`),t=Z(`#old`),n=e.querySelector(`input`),r=0,i=e=>{n.value=e,t.style.opacity=1-e/100};n.oninput=()=>{r++,t.style.opacity=1-n.value/100};function a(s){let c=++r;e.hidden=!s,t.hidden=!s,s&&(t.style.opacity=0,t.getAttribute(`src`)||(t.src=`photo-1948.jpg`),t.decode().then(()=>{if(c!==r)return;if(o(),pp)return i(50);let e=0,a=o=>{if(c!==r)return;e||=o;let s=(o-e)/1e3;s<.8?(n.value=0,t.style.opacity=s/.8):i(Math.max(0,Math.min(1,(s-2.6)/4))*100),s<6.6&&requestAnimationFrame(a)};requestAnimationFrame(a)}).catch(()=>{c===r&&a(!1)}))}function o(){let e=Lf.ph.asp,n=Math.min(innerWidth,innerHeight*e);Object.assign(t.style,{width:n+`px`,height:n/e+`px`})}return{show:a,place:o,set(e){r++,i(e)}}})();Z(`#photos`).onchange=e=>{e.target.value?Tp(e.target.value):Dp()};function Dp(){if(!dp)return;dp=null,Ep.show(!1),bp(),Z(`#photos`).value=``;let e=Q.position.length()*.9,t=Lf.ph.F;Q.up.set(0,1,0);let n=Q.position.clone().addScaledVector(t,-Q.position.y/t.y);e>600&&(Q.position.copy(n).addScaledVector(t,-330),Q.fov=38),sp.target.copy(n),sp.enabled=!0,Q.updateProjectionMatrix(),sp.update()}function Op(){let e=innerWidth,t=innerHeight;Pf.setSize(e,t,!1);{let e=Z(`nav`).offsetHeight;e&&document.documentElement.style.setProperty(`--nav`,e+`px`)}Q.aspect=e/t,dp&&(Q.fov=wp(Lf.ph),Ep.place()),Q.near=dp?5:lp===`walk`?.1:1,Q.updateProjectionMatrix(),Ff.resize(),sm()}addEventListener(`resize`,Op);const kp=new Qs,Ap=new I;let jp=null;const Mp=new Sn(new un,new Yt({color:`#d8472a`,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Mp.visible=!1,If.add(Mp);const Np=e=>{Ap.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),kp.setFromCamera(Ap,Q),qf.forEach(e=>e.visible=!0);let t=kp.intersectObjects(qf)[0];return qf.forEach(e=>e.visible=!1),t?t.object.userData.id:null},Pp=e=>Od[e]||kd;Nf.addEventListener(`pointerdown`,()=>{$&&$.u1&&($=null,Q.up.set(0,1,0),sp.enabled=lp===`orbit`)},{capture:!0}),Nf.addEventListener(`wheel`,()=>{$&&$.u1&&($=null,Q.up.set(0,1,0),sp.enabled=lp===`orbit`)},{capture:!0,passive:!0}),Nf.addEventListener(`pointerdown`,e=>{jp={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY},Nf.classList.add(`drag`),dp&&Dp(),lp===`walk`&&Nf.setPointerCapture(e.pointerId)}),Nf.addEventListener(`pointermove`,e=>{if(jp&&lp===`walk`){up.yaw+=(e.clientX-jp.lx)*.0032,up.pitch=Math.max(-1.2,Math.min(1.3,up.pitch+(e.clientY-jp.ly)*.0032)),jp.lx=e.clientX,jp.ly=e.clientY,sm();return}if(jp||e.pointerType===`touch`)return;let t=Np(e);Nf.classList.toggle(`point`,!!t);let n=Z(`#tag`);n.hidden=!t,t&&(n.textContent=Pp(t).name,n.style.left=e.clientX+`px`,n.style.top=e.clientY+`px`)}),addEventListener(`pointerup`,e=>{if(Nf.classList.remove(`drag`),jp&&e.target===Nf&&Math.hypot(e.clientX-jp.x,e.clientY-jp.y)<5){let t=Np(e);Jp.on||(t?Rp(t):Bp())}jp=null}),Nf.addEventListener(`pointerleave`,()=>Z(`#tag`).hidden=!0),Nf.addEventListener(`wheel`,()=>{dp&&Dp()},{passive:!0});const Fp=[`A guess`,`Rough`,`Fairly sure`,`Sure`],Ip=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`),Lp=(e,t)=>{let n=Su.find(e=>e.id===t),r=e.name===kd.name&&n?` (${Math.round(wu(n.box)[0])}, ${Math.round(wu(n.box)[1])})`:``;return`mailto:${Mf}?subject=${encodeURIComponent(`Beaumont 1948 model: `+e.name+r)}&body=${encodeURIComponent(`Place: `+e.name+r+`

What should change:


How I know (a memory, a photo, a document):

`)}`};function Rp(e){let t=Pp(e),n=Z(`#card`);Z(`#tag`).hidden=!0,n.innerHTML=`<button class="x" aria-label="Close">×</button><h2>${Ip(t.name)}</h2><p class="when">${Ip(t.when)}</p>${t.text.map(e=>`<p>${Ip(e)}</p>`).join(``)}<h3>How sure are we?</h3><div class="sure"><b>Where it stood</b><span>${Fp[t.place]}</span><b>How it looked</b><span>${Fp[t.look]}</span></div><p><b>From the evidence:</b> ${Ip(t.know)}</p><p><b>Guesses:</b> ${Ip(t.guess)}</p><h3>Sources</h3><ul>${t.src.map(e=>`<li><a href="${Dd[e][1]}" target="_blank" rel="noopener">${Ip(Dd[e][0])}</a></li>`).join(``)}</ul><h3>Know something about this?</h3><p>If you remember it, or have a photo, <a href="${Lp(t,e)}">send a correction</a> to ${Mf}.</p>`,Af.pick(e),n.hidden=!1,n.scrollTop=0,n.querySelector(`.x`).onclick=()=>{Bp(),Nf.focus()};let r=qf.find(t=>t.userData.id===e);Mp.geometry.dispose(),Mp.geometry=zp(r),Mp.visible=!0,Z(`#places`).value=Od[e]&&[...Z(`#places`).options].some(t=>t.value===e)?e:``,sm()}function zp(e){let{width:t,depth:n}=e.geometry.parameters,r=e.position.x-t/2-.6,i=e.position.x+t/2+.6,a=e.position.z-n/2-.6,o=e.position.z+n/2+.6,s=.2,c=[],l=(e,t,n,r,i,a)=>{let o=Math.ceil(Math.hypot(n-e,r-t));for(let l=0;l<o;l++){let u=(s,c)=>{let l=e+(n-e)*s/o+i*c,u=t+(r-t)*s/o+a*c;return[l,Uu(l,-u)+.12,u]},d=u(l,0),f=u(l+1,0),p=u(l+1,s),m=u(l,s);c.push(...d,...f,...p,...d,...p,...m)}};l(r,a,i+s,a,0,-1),l(r-s,o,i,o,0,1),l(r,a-s,r,o,-1,0),l(i,a,i,o+s,1,0);let u=new un;return u.setAttribute(`position`,new G(c,3)),u}function Bp(){Z(`#card`).hidden=!0,Mp.visible=!1,Z(`#places`).value=``,sm()}for(let[e,t]of Object.entries(Od).sort((e,t)=>e[1].name.localeCompare(t[1].name)))e.startsWith(`u-`)&&e!==`u-windmill`||Z(`#places`).add(new Option(t.name,e));Z(`#places`).onchange=e=>{let t=e.target.value;if(!t)return Bp();lp!==`orbit`&&xp(`orbit`),dp&&Dp(),Gp(t)};const Vp={wmagnan:[.45,-1],school:[1,-.45],church:[-1,-.55],rw:[1,.25],gobeil:[1,-.3],hermary:[-.4,-1],gagnon:[.75,-1],dubord:[.55,-1],rectory:[-.8,-1],grotto:[1,.35],kiosk:[.7,-1],well:[.3,-1],cemetery:[.9,.7]},Hp=[-24.8,-18.6,-3.1,3.1,32];function Up(e,t,n){let r=Su.filter(t=>t.id!==e).map(e=>[...e.box,e.topY]);e!==`church`&&r.push([-28,-15,-6.5,6.5,34]);for(let e=0;e<40;e++){let i=e/50,a=t[0]+(n[0]-t[0])*i,o=t[1]+(n[1]-t[1])*i,s=t[2]+(n[2]-t[2])*i;for(let e of r)if(a>e[0]-1.5&&a<e[1]+1.5&&-s>e[2]-1.5&&-s<e[3]+1.5&&o<e[4]+1.5)return!0}return!1}function Wp(e,t=1,n=Vp[e]){let r=qf.find(t=>t.userData.id===e),i=r.geometry.parameters,a=t*Math.max(i.width,i.height*1.15,i.depth)*(e===`cemetery`?.8:e===`church`?1.75:1.5)*(innerWidth<761?1.5:1)+9,[o,s]=n||[1,.5],c=Math.hypot(o,s),l=r.position,u=[l.x,l.y+(e===`church`?5:-i.height*.08),l.z],d=e=>[l.x+o/c*a*e,l.y+a*.3*e,l.z-s/c*a*e],f=1;for(;f>.5&&Up(e,d(f),u);)f-=.04;return[d(f),u]}function Gp(e){Rp(e),_p(...Wp(e),null,38,null,!0)}const Kp=()=>!Z(`#card`).hidden&&!dp&&!Jp.on,qp=()=>Jp.on?Jp.at===`photo`?0:Z(`#tour`).offsetHeight/2:Kp()&&innerWidth<761?innerHeight*.22:0,Jp=vf({photo:!0,start(){lp!==`orbit`&&xp(`orbit`),Bp(),Z(`#evidence`).checked&&Z(`#evidence`).click(),Z(`#hint`).hidden=!0},walk:()=>xp(`walk`),go(e){if(Ep.show(!1),dp){dp=null,Z(`#photos`).value=``;let e=Cp(`48`);sp.target.set(...e.t),bp(),Q.near=1}if(Mp.visible=!1,e===`photo`){let e=Cp(`48`);return _p(e.p,e.t,e.up,wp(e),()=>Tp(`48`))}if(e===`end`)return _p(...cp,null,38);qf.find(t=>t.userData.id===e);let[t,n]=Wp(e,e===`church`||e===`cemetery`||e===`school`?1.05:1.3,e===`church`?[-1,.42]:Vp[e]);_p(t,n,null,38,()=>{Af.pick(e)})},stop(e,t){Z(`#hint`).hidden=!1,dp&&Dp(),Q.up.set(0,1,0),e||($=null,sp.enabled=!0,t===`end`&&mp(...cp)),sm()}});Z(`#start`).onclick=Jp.begin,Z(`#sound`).onchange=e=>{Af.set(e.target.checked)||(e.target.checked=!1)},addEventListener(`keydown`,e=>{e.target.matches(`select,input`)||(fp[e.code]=!0,e.code===`Escape`&&Bp(),lp===`walk`&&/Arrow|Key[WASD]/.test(e.code)&&(e.preventDefault(),sm()))}),addEventListener(`keyup`,e=>fp[e.code]=!1),addEventListener(`blur`,()=>{for(let e in fp)fp[e]=!1}),document.querySelectorAll(`#pad button`).forEach(e=>{e.onpointerdown=()=>{fp[e.dataset.k]=!0,sm()},e.onpointerup=e.onpointerleave=e.onpointercancel=()=>fp[e.dataset.k]=!1});const Yp=(e,t)=>e>-30.1&&e<-24&&Math.abs(t)<3.3,Xp=(e,t)=>{let n=Uu(e,t);return e>-66&&e<-63&&t>-21.9&&t<-7.9?Math.max(n,Qp+.55*Math.min(1,(-63-e)/.7)):Yp(e,t)&&Math.abs(t)<2.7?Math.max(n,Zp+1.45*Math.min(1,Math.max(0,(e+29.6)/2.5))):n},Zp=Su.find(e=>e.id===`church`).z,Qp=Su.find(e=>e.id===`rw`).z,$p=[[-62.6,-13.25],[-62.55,-14.05],[-63.05,-14.45],[-57.9,131.7],[-57.9,133.7]];for(let[e,t,n]of Pl)for(let r of[-1.45,-.5,.5,1.45])$p.push([e+Math.cos(n)*r,t+Math.sin(n)*r,1.25]);for(let e of[tu.doc,tu.part])for(let[t,n,r]of e)r!==`f`&&$p.push([t,n,.6]);ou.posts.forEach(([e,t],n,r)=>{let i=r[n+1];if(i&&n!==ou.gate)for(let n=0;n<=1;n+=.1)$p.push([e+(i[0]-e)*n,t+(i[1]-t)*n,.42])}),$p.push(...Cd);for(let e of Yf.list)e.kind!==`bush`&&$p.push([e.x,e.y,.3+e.h*.03]);function em(e,t){if(Yp(e,t)&&Math.abs(t)>2.35)return!0;for(let[n,r,i=.55]of $p)if(Math.hypot(e-n,t-r)<i)return!0;for(let n of Su)if(n.id!==`u-windmill`){let r=n.box;if(e>r[0]-.5&&e<r[1]+.5&&t>r[2]-.5&&t<r[3]+.5)return!0}return e<X.x0+2||e>X.x1-2||t<X.y0+2||t>X.y1-2}const tm=[...Yf.group.children,...Yf.away.children.slice(0,4),...Zf.children];let nm=!1;function rm(e){if(e!==nm){nm=e;for(let t of tm)e?(t.userData.smooth=t.material,t.material=sf(t.material)):t.material=t.userData.smooth}}let im=0,am=0,om=0;function sm(){om=0}const cm=new Us,lm=[...Su.map(e=>[...e.box,e.id===`church`?20:e.topY]),Hp],um=new V(1e6,0,0);function dm(){let e=Q.position;if(lp!==`orbit`||Q.near>1&&Q.near!==5&&e.distanceToSquared(um)<.04)return;um.copy(e);let t=e.y-Uu(e.x,-e.z)-12;if(t>2){for(let n of lm)t=Math.min(t,Math.hypot(Math.max(n[0]-e.x,0,e.x-n[1]),Math.max(n[2]+e.z,0,-e.z-n[3]),Math.max(0,e.y-n[4]))-1.5);for(let n of Yf.list)t=Math.min(t,Math.hypot(Math.max(0,Math.hypot(e.x-n.x,-e.z-n.y)-n.h*.45),Math.max(0,e.y-Uu(n.x,n.y)-n.h*1.1))-1)}let n=Math.max(1,Math.min(60,t*.5));Math.abs(n-Q.near)>Q.near*.03&&(Q.near=n,Q.updateProjectionMatrix(),sm())}function fm(e,t=e){if($&&$.u1){let e=$;gp+=(t-gp)*.15,e.k=Math.min(1,e.k+gp/e.s);let n=e.k,r=hp.ease(n);hp.at(e.r,r,e.p||=[0,0,0],e.t||=[0,0,0]),Q.position.fromArray(e.p),sp.target.fromArray(e.t),n>=1&&(Q.position.copy(e.p1),sp.target.copy(e.t1)),Q.up.lerpVectors(e.u0,e.u1,r).normalize(),Q.lookAt(sp.target),Q.fov=e.f0+(e.f1-e.f0)*r,am=e.l0+(qp()-e.l0)*r,Q.updateProjectionMatrix(),sm(),n>=1&&($=null,sp.enabled=lp===`orbit`,e.then&&e.then())}else if($){$.k=Math.min(1,$.k+t/$.s);let e=$.k<1?1-(1-$.k)**3:1;Q.position.lerpVectors($.p0,$.p1,e),sp.target.lerpVectors($.t0,$.t1,e),Q.fov=$.f0+($.f1-$.f0)*e,Q.updateProjectionMatrix(),$.k>=1&&($=null),sm()}{let t=Kp()&&innerWidth>900?170:0,n=qp();if($&&$.u1)im+=(t-im)*Math.min(1,e*6);else if(Math.abs(t-im)+Math.abs(n-am)>.5){let r=pp?1:Math.min(1,e*(Jp.on?2.5:6));im+=(t-im)*r,am+=(n-am)*r,sm()}else im=t,am=n;im||am?Q.setViewOffset(innerWidth,innerHeight,im,am,innerWidth,innerHeight):Q.view&&Q.clearViewOffset()}if(lp===`orbit`&&!dp&&!($&&$.u1)){sp.update()&&sm();let e=Uu(Q.position.x,-Q.position.z)+1.2;Q.position.y<e&&(Q.position.y=e)}dm();{let e=Q.position,t=lp===`walk`;if(Xf.follow(t,e.x,-e.z)&&sm(),e.distanceToSquared(Lf.seen)>9){Lf.seen.copy(e),Xf.thin(e);for(let t of Yf.group.children){let n=t.boundingSphere,[r,i]=t.userData.lod;t.geometry=pm||e.distanceTo(n.center)-n.radius>70?i:r}}let n=Math.hypot(e.x-Lf.aim[0],e.z-Lf.aim[1]);if(t?Lf.aim[2]>100||n>30:Lf.aim[2]<100)t?Vf(e.x,e.z,85):Vf(-60,-20,226),sm();else if(t&&n>9&&!Bf.busy){let t=e.x,n=e.z;Bf.later(t,n,85,()=>{Lf.aim=[t,n,85],sm()})}Bf.busy&&sm()}if(lp===`walk`){let t=(fp.KeyW||fp.ArrowUp?1:0)-(fp.KeyS||fp.ArrowDown?1:0),n=+!!fp.KeyD-!!fp.KeyA,r=+!!fp.ArrowLeft-!!fp.ArrowRight;up.yaw+=r*e*1.7,(t||n||r)&&sm();let i=(fp.ShiftLeft||fp.ShiftRight?11:4.6)*e,a=Math.hypot(t,n)||1,o=(-Math.sin(up.yaw)*t+Math.cos(up.yaw)*n)/a*i,s=(-Math.cos(up.yaw)*t-Math.sin(up.yaw)*n)/a*i,c=Q.position,l=c.x,u=c.z;em(c.x+o,-c.z)||(c.x+=o),em(c.x,-(c.z+s))||(c.z+=s),(t||n)&&Af.walk(Math.hypot(c.x-l,c.z-u),Xp(c.x,-c.z)>Uu(c.x,-c.z)+.05?Yp(c.x,-c.z)?`gravel`:`wood`:ad(c.x,-c.z,0)?`gravel`:`grass`,i>8*e),c.y+=(Xp(c.x,-c.z)+1.7-c.y)*Math.min(1,e*9),Q.rotation.set(up.pitch,up.yaw,0,`YXZ`)}}let pm=!1,mm=0,hm=!1;function gm(e){e!==pm&&(pm=e,Pf.setPixelRatio(e?1:Math.min(devicePixelRatio,innerWidth<761?1.5:2)),Ff.plain=e,Bf.size(e?1536:innerWidth<761?2048:4096),Zf.visible=!e&&!Z(`#evidence`).checked,Lf.seen.set(1e6,0,0),Lf.aim=[1e6,0,Lf.aim[2]],Vf(lp===`walk`?Q.position.x:-60,lp===`walk`?Q.position.z:-20,lp===`walk`?85:226),Op(),ym=16)}Z(`#full`).onclick=()=>{gm(!1),Z(`#simple`).hidden=!0},Z(`#keep`).onclick=()=>{Z(`#simple`).hidden=!0};let _m=devicePixelRatio>1.4?.5:.75,vm=_m+.1,ym=16,bm=0;function xm(e){requestAnimationFrame(xm);let t=Math.min(.4,cm.getDelta());fm(Math.min(.05,t),t),Rf.shadow.autoUpdate=!1,rm(om<4&&lp===`orbit`&&!dp),om<4?(Ff.render(If,Q,pm?Math.max(vm,.75):vm),om<2&&e-bm<200&&(ym+=(e-bm-ym)*.08,ym>23&&vm>_m?(vm=Math.max(_m,vm-.05),ym=19):ym>38&&!hm&&!document.hidden?++mm>60&&(hm=!0,gm(!0),Z(`#simple`).hidden=!1):ym<17.2&&vm<.85&&!($&&$.u1)&&(vm+=.002))):om===4&&Ff.render(If,Q),om++,bm=e}Q.position.set(...cp[0]),sp.target.set(...cp[1]),Op(),Rf.shadow.needsUpdate=!0,op();const Sm=Z(`#evidence`),Cm=Z(`#hideguess`);for(let e of[Sm,Cm])e.addEventListener(`change`,()=>{Bf.stop(),Rf.shadow.needsUpdate=!0});xm(0),Z(`#load`).remove(),location.hash===`#tour`&&Jp.begin(),window.__b={trees:Yf.list,get tick(){return gp},tour:Jp,fade:Ep,sound:Af,lighter:gm,stand:Wp,blocked:em,get lite(){return pm},get fly(){return $},step:fm,pick:(e,t)=>Np({clientX:e,clientY:t}),at:e=>{let t=qf.find(t=>t.userData.id===e).position.clone().project(Q);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]},scene:If,camera:Q,renderer:Pf,orbit:sp,open:Rp,visit:Gp,setMode:xp,photoView:Tp,goTo:mp,get look(){return up},height:Uu,PH:Sp,BUILD:Su,edges:rm,frame(){rm(!1),fm(.02),Rf.shadow.needsUpdate=!0,Ff.render(If,Q)},post:Ff,sun:Rf,aim:Vf,shade:Bf,G:Xf,get light(){return vm},get beat(){return ym}};export{Tp as photoView};