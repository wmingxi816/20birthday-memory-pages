(()=>{var ph="170";var xp=0,Su=1,yp=2;var Ea=1,_p=2,xi=3,oi=0,tn=1,de=2,Yi=0,Mi=1,$i=2,wu=3,Tu=4,Mp=5,ms=100,bp=101,Sp=102,wp=103,Tp=104,Ap=200,Ep=201,Cp=202,Rp=203,qc=204,Yc=205,Ip=206,Pp=207,Lp=208,Up=209,Dp=210,Np=211,Fp=212,Op=213,Bp=214,Zc=0,Jc=1,$c=2,ar=3,Kc=4,jc=5,Qc=6,tl=7,mh=0,zp=1,kp=2,Zi=0,Vp=1,Hp=2,Gp=3,Wp=4,Xp=5,qp=6,Yp=7;var Df=300,cr=301,lr=302,el=303,nl=304,Ca=306,il=1e3,vs=1001,sl=1002,Rn=1003,Zp=1004;var To=1005;var yn=1006,hc=1007;var xs=1008;var Si=1009,Nf=1010,Ff=1011,jr=1012,gh=1013,ys=1014,ri=1015,ro=1016,vh=1017,xh=1018,hr=1020,Of=35902,Bf=1021,zf=1022,Yn=1023,kf=1024,Vf=1025,sr=1026,ur=1027,yh=1028,_h=1029,Hf=1030,Mh=1031;var bh=1033,ta=33776,ea=33777,na=33778,ia=33779,rl=35840,ol=35841,al=35842,cl=35843,ll=36196,hl=37492,ul=37496,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,vl=37813,xl=37814,yl=37815,_l=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,Tl=37821,sa=36492,Al=36494,El=36495,Gf=36283,Cl=36284,Rl=36285,Il=36286;var ra=2300,Pl=2301,uc=2302,Au=2400,Eu=2401,Cu=2402;var Jp=3200,$p=3201;var Sh=0,Kp=1,Xi="",Ae="srgb",br="srgb-linear",Ra="linear",we="srgb";var Bs=7680;var Ru=519,jp=512,Qp=513,tm=514,Wf=515,em=516,nm=517,im=518,sm=519,Ll=35044,Xf=35048;var Iu="300 es",_i=2e3,oa=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Ul=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function fn(i,t,e){return Math.max(t,Math.min(e,i))}function rm(i,t){return(i%t+t)%t}function dc(i,t,e){return(1-e)*i+e*t}function si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],p=n[5],m=n[8],v=s[0],g=s[3],d=s[6],b=s[1],S=s[4],y=s[7],E=s[2],w=s[5],x=s[8];return r[0]=o*v+a*b+c*E,r[3]=o*g+a*S+c*w,r[6]=o*d+a*y+c*x,r[1]=l*v+f*b+h*E,r[4]=l*g+f*S+h*w,r[7]=l*d+f*y+h*x,r[2]=u*v+p*b+m*E,r[5]=u*g+p*S+m*w,r[8]=u*d+p*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,p=l*r-o*c,m=e*h+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(s*l-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pc.makeScale(t,e)),this}rotate(t){return this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new ie;function qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function om(){let i=Qr("canvas");return i.style.display="block",i}var Pu={};function Jr(i){i in Pu||(Pu[i]=!0,console.warn(i))}function am(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fe={enabled:!0,workingColorSpace:br,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lu=[.64,.33,.3,.6,.15,.06],Uu=[.2126,.7152,.0722],Du=[.3127,.329],Nu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[br]:{primaries:Lu,whitePoint:Du,transfer:Ra,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:Uu,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:Lu,whitePoint:Du,transfer:we,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:Uu,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}});var zs,Dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zs===void 0&&(zs=Qr("canvas")),zs.width=t.width,zs.height=t.height;let n=zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hm=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,Ge=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vs,s=vs,r=yn,o=xs,a=Yn,c=Si,l=i.DEFAULT_ANISOTROPY,f=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ji(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case il:t.x=t.x-Math.floor(t.x);break;case vs:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case il:t.y=t.y-Math.floor(t.y);break;case vs:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Df;Ge.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],p=c[5],m=c[9],v=c[2],g=c[6],d=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(p+1)/2,E=(d+1)/2,w=(f+u)/4,x=(h+v)/4,T=(m+g)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-v)/b,this.z=(u-f)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(h!==v||c!==u||l!==p||f!==m){let g=1-a,d=c*u+l*p+f*m+h*v,b=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let E=Math.sqrt(S),w=Math.atan2(E,d*b);g=Math.sin(g*w)/E,a=Math.sin(a*w)/E}let y=a*b;if(c=c*g+u*y,l=l*g+p*y,f=f*g+m*y,h=h*g+v*y,g===1-a){let E=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=E,l*=E,f*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+f*h+c*p-l*u,t[e+1]=c*m+f*u+l*h-a*p,t[e+2]=l*m+f*p+a*u-c*h,t[e+3]=f*m-a*h-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*p*m,this._y=l*p*h-u*f*m,this._z=l*f*m+u*p*h,this._w=l*f*h-u*p*m;break;case"YXZ":this._x=u*f*h+l*p*m,this._y=l*p*h-u*f*m,this._z=l*f*m-u*p*h,this._w=l*f*h+u*p*m;break;case"ZXY":this._x=u*f*h-l*p*m,this._y=l*p*h+u*f*m,this._z=l*f*m+u*p*h,this._w=l*f*h-u*p*m;break;case"ZYX":this._x=u*f*h-l*p*m,this._y=l*p*h+u*f*m,this._z=l*f*m-u*p*h,this._w=l*f*h+u*p*m;break;case"YZX":this._x=u*f*h+l*p*m,this._y=l*p*h+u*f*m,this._z=l*f*m-u*p*h,this._w=l*f*h-u*p*m;break;case"XZY":this._x=u*f*h-l*p*m,this._y=l*p*h-u*f*m,this._z=l*f*m+u*p*h,this._w=l*f*h+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new O,Ou=new en,Zn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Eo.subVectors(this.max,zr),ks.subVectors(t.a,zr),Vs.subVectors(t.b,zr),Hs.subVectors(t.c,zr),zi.subVectors(Vs,ks),ki.subVectors(Hs,Vs),cs.subVectors(ks,Hs);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-cs.z,cs.y,zi.z,0,-zi.x,ki.z,0,-ki.x,cs.z,0,-cs.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-cs.y,cs.x,0];return!vc(e,ks,Vs,Hs,Eo)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,ks,Vs,Hs,Eo))?!1:(Co.crossVectors(zi,ki),e=[Co.x,Co.y,Co.z],vc(e,ks,Vs,Hs,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new O,new O,new O,new O,new O,new O,new O,new O],Wn=new O,Ao=new Zn,ks=new O,Vs=new O,Hs=new O,zi=new O,ki=new O,cs=new O,zr=new O,Eo=new O,Co=new O,ls=new O;function vc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),f=n.dot(ls);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var fm=new Zn,kr=new O,xc=new O,ji=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(xc)),this.expandByPoint(kr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new O,yc=new O,Ro=new O,Vi=new O,_c=new O,Io=new O,Mc=new O,to=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yc.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(yc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Vi.dot(this.direction),c=-Vi.dot(Ro),l=Vi.lengthSq(),f=Math.abs(1-o*o),h,u,p,m;if(f>0)if(h=o*c-a,u=o*a-c,m=r*f,h>=0)if(u>=-m)if(u<=m){let v=1/f;h*=v,u*=v,p=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(yc).addScaledVector(Ro,u),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){_c.subVectors(e,t),Io.subVectors(n,t),Mc.crossVectors(_c,Io);let o=this.direction.dot(Mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);let c=a*this.direction.dot(Io.crossVectors(Vi,Io));if(c<0)return null;let l=a*this.direction.dot(_c.cross(Vi));if(l<0||c+l>o)return null;let f=-a*Vi.dot(Mc);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,c,l,f,h,u,p,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,h,u,p,m,v,g)}set(t,e,n,s,r,o,a,c,l,f,h,u,p,m,v,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,p=o*h,m=a*f,v=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=p+m*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,p=c*h,m=l*f,v=l*h;e[0]=u+v*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=p*a-m,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,p=c*h,m=l*f,v=l*h;e[0]=u-v*a,e[4]=-o*h,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*f,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,p=o*h,m=a*f,v=a*h;e[0]=c*f,e[4]=m*l-p,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,m=a*c,v=a*l;e[0]=c*f,e[4]=v-u*h,e[8]=m*h+p,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=p*h+m,e[10]=u-v*h}else if(t.order==="XZY"){let u=o*c,p=o*l,m=a*c,v=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+v,e[5]=o*f,e[9]=p*h-m,e[2]=m*h-p,e[6]=a*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,pm)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Hi.crossVectors(n,En),Hi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Hi.crossVectors(n,En)),Hi.normalize(),Po.crossVectors(En,Hi),s[0]=Hi.x,s[4]=Po.x,s[8]=En.x,s[1]=Hi.y,s[5]=Po.y,s[9]=En.y,s[2]=Hi.z,s[6]=Po.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],p=n[13],m=n[2],v=n[6],g=n[10],d=n[14],b=n[3],S=n[7],y=n[11],E=n[15],w=s[0],x=s[4],T=s[8],M=s[12],_=s[1],I=s[5],R=s[9],P=s[13],U=s[2],D=s[6],N=s[10],Z=s[14],H=s[3],et=s[7],W=s[11],J=s[15];return r[0]=o*w+a*_+c*U+l*H,r[4]=o*x+a*I+c*D+l*et,r[8]=o*T+a*R+c*N+l*W,r[12]=o*M+a*P+c*Z+l*J,r[1]=f*w+h*_+u*U+p*H,r[5]=f*x+h*I+u*D+p*et,r[9]=f*T+h*R+u*N+p*W,r[13]=f*M+h*P+u*Z+p*J,r[2]=m*w+v*_+g*U+d*H,r[6]=m*x+v*I+g*D+d*et,r[10]=m*T+v*R+g*N+d*W,r[14]=m*M+v*P+g*Z+d*J,r[3]=b*w+S*_+y*U+E*H,r[7]=b*x+S*I+y*D+E*et,r[11]=b*T+S*R+y*N+E*W,r[15]=b*M+S*P+y*Z+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],p=t[14],m=t[3],v=t[7],g=t[11],d=t[15];return m*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*p-n*c*p)+v*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*f-r*c*f)+g*(+e*l*h-e*a*p-r*o*h+n*o*p+r*a*f-n*l*f)+d*(-s*a*f-e*c*h+e*a*u+s*o*h-n*o*u+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],p=t[11],m=t[12],v=t[13],g=t[14],d=t[15],b=h*g*l-v*u*l+v*c*p-a*g*p-h*c*d+a*u*d,S=m*u*l-f*g*l-m*c*p+o*g*p+f*c*d-o*u*d,y=f*v*l-m*h*l+m*a*p-o*v*p-f*a*d+o*h*d,E=m*h*c-f*v*c-m*a*u+o*v*u+f*a*g-o*h*g,w=e*b+n*S+s*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/w;return t[0]=b*x,t[1]=(v*u*r-h*g*r-v*s*p+n*g*p+h*s*d-n*u*d)*x,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*d+n*c*d)*x,t[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*p-n*c*p)*x,t[4]=S*x,t[5]=(f*g*r-m*u*r+m*s*p-e*g*p-f*s*d+e*u*d)*x,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*d-e*c*d)*x,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*p+e*c*p)*x,t[8]=y*x,t[9]=(m*h*r-f*v*r-m*n*p+e*v*p+f*n*d-e*h*d)*x,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*d+e*a*d)*x,t[11]=(f*a*r-o*h*r-f*n*l+e*h*l+o*n*p-e*a*p)*x,t[12]=E*x,t[13]=(f*v*s-m*h*s+m*n*u-e*v*u-f*n*g+e*h*g)*x,t[14]=(m*a*s-o*v*s-m*n*c+e*v*c+o*n*g-e*a*g)*x,t[15]=(o*h*s-f*a*s+f*n*c-e*h*c-o*n*u+e*a*u)*x,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,p=r*f,m=r*h,v=o*f,g=o*h,d=a*h,b=c*l,S=c*f,y=c*h,E=n.x,w=n.y,x=n.z;return s[0]=(1-(v+d))*E,s[1]=(p+y)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(u+d))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+S)*x,s[9]=(g-b)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let l=1/r,f=1/o,h=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_i){let c=this.elements,l=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),p,m;if(a===_i)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===oa)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i){let c=this.elements,l=1/(e-t),f=1/(n-s),h=1/(o-r),u=(e+t)*l,p=(n+s)*f,m,v;if(a===_i)m=(o+r)*h,v=-2*h;else if(a===oa)m=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new O,Xn=new oe,dm=new O(0,0,0),pm=new O(1,1,1),Hi=new O,Po=new O,En=new O,Bu=new oe,zu=new en,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mm=0,ku=new O,Ws=new en,mi=new oe,Lo=new O,Vr=new O,gm=new O,vm=new en,Vu=new O(1,0,0),Hu=new O(0,1,0),Gu=new O(0,0,1),Wu={type:"added"},xm={type:"removed"},Xs={type:"childadded",child:null},bc={type:"childremoved",child:null},ke=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new gn,n=new en,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ie}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Vr,Lo,this.up):mi.lookAt(Lo,Vr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(mi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xm),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new O(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new O,gi=new O,Sc=new O,vi=new O,qs=new O,Ys=new O,Xu=new O,wc=new O,Tc=new O,Ac=new O,Ec=new Ee,Cc=new Ee,Rc=new Ee,qi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),gi.subVectors(n,e),Sc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(gi),c=qn.dot(Sc),l=gi.dot(gi),f=gi.dot(Sc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(l*c-a*f)*u,m=(o*f-a*c)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ec.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ec.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ec,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),gi.subVectors(t,e),qn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),qn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),wc.subVectors(t,n);let c=qs.dot(wc),l=Ys.dot(wc);if(c<=0&&l<=0)return e.copy(n);Tc.subVectors(t,s);let f=qs.dot(Tc),h=Ys.dot(Tc);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(qs,o);Ac.subVectors(t,r);let p=qs.dot(Ac),m=Ys.dot(Ac);if(m>=0&&p<=m)return e.copy(r);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ys,a);let g=f*m-p*h;if(g<=0&&h-f>=0&&p-m>=0)return Xu.subVectors(r,s),a=(h-f)/(h-f+(p-m)),e.copy(s).addScaledVector(Xu,a);let d=1/(g+v+u);return o=v*d,a=u*d,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=rm(t,1),e=fn(e,0,1),n=fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ic(o,r,t+1/3),this.g=Ic(o,r,t),this.b=Ic(o,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return fe.fromWorkingColorSpace(un.copy(this),t),Math.round(fn(un.r*255,0,255))*65536+Math.round(fn(un.g*255,0,255))*256+Math.round(fn(un.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Ae){fe.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Uo);let n=dc(Gi.h,Uo.h,e),s=dc(Gi.s,Uo.s,e),r=dc(Gi.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Tt;Tt.NAMES=Yf;var ym=0,ai=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ji(),this.name="",this.blending=Mi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qc&&(n.blendSrc=this.blendSrc),this.blendDst!==Yc&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ie=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new O,Do=new qt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}};var la=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=0,On=new oe,Pc=new ke,Zs=new O,Cn=new Zn,Hr=new Zn,Qe=new O,Me=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?ha:la)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Cn.min,Hr.min),Cn.expandByPoint(Qe),Qe.addVectors(Cn.max,Hr.max),Cn.expandByPoint(Qe)):(Cn.expandByPoint(Hr.min),Cn.expandByPoint(Hr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Qe.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(t,l),Qe.add(Zs)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new O,c[T]=new O;let l=new O,f=new O,h=new O,u=new qt,p=new qt,m=new qt,v=new O,g=new O;function d(T,M,_){l.fromBufferAttribute(n,T),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),u.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),f.sub(l),h.sub(l),p.sub(u),m.sub(u);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(I),a[T].add(v),a[M].add(v),a[_].add(v),c[T].add(g),c[M].add(g),c[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,M=b.length;T<M;++T){let _=b[T],I=_.start,R=_.count;for(let P=I,U=I+R;P<U;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new O,y=new O,E=new O,w=new O;function x(T){E.fromBufferAttribute(s,T),w.copy(E);let M=a[T];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(w,M);let I=y.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,I)}for(let T=0,M=b.length;T<M;++T){let _=b[T],I=_.start,R=_.count;for(let P=I,U=I+R;P<U;P+=3)x(t.getX(P+0)),x(t.getX(P+1)),x(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,f=new O,h=new O;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),p=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*f;for(let d=0;d<f;d++)u[m++]=l[p++]}return new Re(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let p=l[h];f.push(p.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new oe,hs=new to,No=new ji,Yu=new O,Fo=new O,Oo=new O,Bo=new O,Lc=new O,zo=new O,Zu=new O,ko=new O,ee=class extends ke{constructor(t=new Me,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(Lc.fromBufferAttribute(h,t),o?zo.addScaledVector(Lc,f):zo.addScaledVector(Lc.sub(e),f))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(No.containsPoint(hs.origin)===!1&&(hs.intersectSphere(No,Yu)===null||hs.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],d=o[g.materialIndex],b=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,E=S;y<E;y+=3){let w=a.getX(y),x=a.getX(y+1),T=a.getX(y+2);s=Vo(this,d,t,n,l,f,h,w,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let b=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Vo(this,o,t,n,l,f,h,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],d=o[g.materialIndex],b=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,E=S;y<E;y+=3){let w=y,x=y+1,T=y+2;s=Vo(this,d,t,n,l,f,h,w,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let b=g,S=g+1,y=g+2;s=Vo(this,o,t,n,l,f,h,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mm(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ko);return l<e.near||l>e.far?null:{distance:l,point:ko.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Fo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,Bo);let f=Mm(i,t,e,n,Fo,Oo,Bo,Zu);if(f){let h=new O;qi.getBarycoord(Zu,Fo,Oo,Bo,h),s&&(f.uv=qi.getInterpolatedAttribute(s,a,c,l,h,new qt)),r&&(f.uv1=qi.getInterpolatedAttribute(r,a,c,l,h,new qt)),o&&(f.normal=qi.getInterpolatedAttribute(o,a,c,l,h,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};qi.getNormal(Fo,Oo,Bo,u.normal),f.face=u,f.barycoord=h}return f}var Jn=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(h,2));function m(v,g,d,b,S,y,E,w,x,T,M){let _=y/x,I=E/T,R=y/2,P=E/2,U=w/2,D=x+1,N=T+1,Z=0,H=0,et=new O;for(let W=0;W<N;W++){let J=W*I-P;for(let rt=0;rt<D;rt++){let St=rt*_-R;et[v]=St*b,et[g]=J*S,et[d]=U,l.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[d]=w>0?1:-1,f.push(et.x,et.y,et.z),h.push(rt/x),h.push(1-W/T),Z+=1}}for(let W=0;W<T;W++)for(let J=0;J<x;J++){let rt=u+J+D*W,St=u+J+D*(W+1),X=u+(J+1)+D*(W+1),ot=u+(J+1)+D*W;c.push(rt,St,ot),c.push(St,X,ot),H+=6}a.addGroup(p,H,M),p+=H,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Sm={clone:fr,merge:mn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ua=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new O,Ju=new qt,$u=new qt,dn=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,$u),e.subVectors($u,Ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,$s=1,Ol=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Js,$s,t,e);s.layers=this.layers,this.add(s);let r=new dn(Js,$s,t,e);r.layers=this.layers,this.add(r);let o=new dn(Js,$s,t,e);o.layers=this.layers,this.add(o);let a=new dn(Js,$s,t,e);a.layers=this.layers,this.add(a);let c=new dn(Js,$s,t,e);c.layers=this.layers,this.add(c);let l=new dn(Js,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fa=class extends Ge{constructor(t,e,n,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Yi});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=yn),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Uc=new O,Am=new O,Em=new ie,yi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new ji,Ho=new O,_s=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],u=s[7],p=s[8],m=s[9],v=s[10],g=s[11],d=s[12],b=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,g-p,y-d).normalize(),n[1].setComponents(c+r,u+l,g+p,y+d).normalize(),n[2].setComponents(c+o,u+f,g+m,y+b).normalize(),n[3].setComponents(c-o,u-f,g-m,y-b).normalize(),n[4].setComponents(c-a,u-h,g-v,y-S).normalize(),e===_i)n[5].setComponents(c+a,u+h,g+v,y+S).normalize();else if(e===oa)n[5].setComponents(a,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cm(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<h.length;p++){let m=h[u],v=h[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let p=0,m=h.length;p<m;p++){let v=h[p];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var _n=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,p=[],m=[],v=[],g=[];for(let d=0;d<f;d++){let b=d*u-o;for(let S=0;S<l;S++){let y=S*h-r;m.push(y,-b,0),v.push(0,0,1),g.push(S/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let S=b+l*d,y=b+l*(d+1),E=b+1+l*(d+1),w=b+1+l*d;p.push(S,y,w),p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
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
}`,Cg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,ev=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Rm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Um,alphatest_pars_fragment:Dm,aomap_fragment:Nm,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:km,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:$m,color_vertex:Km,common:jm,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:fg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:vg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:yg,lights_pars_begin:_g,lights_toon_fragment:bg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Eg,lights_fragment_begin:Cg,lights_fragment_maps:Rg,lights_fragment_end:Ig,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Dg,map_fragment:Ng,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:kg,morphinstance_vertex:Vg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:t0,iridescence_pars_fragment:e0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:o0,dithering_pars_fragment:a0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:f0,shadowmask_pars_fragment:d0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:v0,specularmap_fragment:x0,specularmap_pars_fragment:y0,tonemapping_fragment:_0,tonemapping_pars_fragment:M0,transmission_fragment:b0,transmission_pars_fragment:S0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:E0,background_vert:C0,background_frag:R0,backgroundCube_vert:I0,backgroundCube_frag:P0,cube_vert:L0,cube_frag:U0,depth_vert:D0,depth_frag:N0,distanceRGBA_vert:F0,distanceRGBA_frag:O0,equirect_vert:B0,equirect_frag:z0,linedashed_vert:k0,linedashed_frag:V0,meshbasic_vert:H0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:K0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:tv,meshtoon_frag:ev,points_vert:nv,points_frag:iv,shadow_vert:sv,shadow_frag:rv,sprite_vert:ov,sprite_frag:av},gt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},ii={basic:{uniforms:mn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:mn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:mn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:mn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:mn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:mn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:mn([gt.points,gt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:mn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:mn([gt.common,gt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:mn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:mn([gt.sprite,gt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:mn([gt.common,gt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:mn([gt.lights,gt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ii.physical={uniforms:mn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Go={r:0,b:0,g:0},fs=new gn,cv=new oe;function lv(i,t,e,n,s,r,o){let a=new Tt(0),c=r===!0?0:1,l,f,h=null,u=0,p=null;function m(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function v(b){let S=!1,y=m(b);y===null?d(a,c):y&&y.isColor&&(d(y,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,S){let y=m(S);y&&(y.isCubeTexture||y.mapping===Ca)?(f===void 0&&(f=new ee(new Jn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:fr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),fs.copy(S.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(fs)),f.material.toneMapped=fe.getTransfer(y.colorSpace)!==we,(h!==y||u!==y.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,p=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ee(new _n(2,2),new qe({name:"BackgroundMaterial",uniforms:fr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,S){b.getRGB(Go,Zf(i)),n.buffers.color.setClear(Go.r,Go.g,Go.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:v,addToRenderList:g}}function hv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,I,R,P,U){let D=!1,N=h(P,R,I);r!==N&&(r=N,l(r.object)),D=p(_,P,R,U),D&&m(_,P,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(_,I,R,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function h(_,I,R){let P=R.wireframe===!0,U=n[_.id];U===void 0&&(U={},n[_.id]=U);let D=U[I.id];D===void 0&&(D={},U[I.id]=D);let N=D[P];return N===void 0&&(N=u(c()),D[P]=N),N}function u(_){let I=[],R=[],P=[];for(let U=0;U<e;U++)I[U]=0,R[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:P,object:_,attributes:{},index:null}}function p(_,I,R,P){let U=r.attributes,D=I.attributes,N=0,Z=R.getAttributes();for(let H in Z)if(Z[H].location>=0){let W=U[H],J=D[H];if(J===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),W===void 0||W.attribute!==J||J&&W.data!==J.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function m(_,I,R,P){let U={},D=I.attributes,N=0,Z=R.getAttributes();for(let H in Z)if(Z[H].location>=0){let W=D[H];W===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(W=_.instanceColor));let J={};J.attribute=W,W&&W.data&&(J.data=W.data),U[H]=J,N++}r.attributes=U,r.attributesNum=N,r.index=P}function v(){let _=r.newAttributes;for(let I=0,R=_.length;I<R;I++)_[I]=0}function g(_){d(_,0)}function d(_,I){let R=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;R[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),U[_]!==I&&(i.vertexAttribDivisor(_,I),U[_]=I)}function b(){let _=r.newAttributes,I=r.enabledAttributes;for(let R=0,P=I.length;R<P;R++)I[R]!==_[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function S(_,I,R,P,U,D,N){N===!0?i.vertexAttribIPointer(_,I,R,U,D):i.vertexAttribPointer(_,I,R,P,U,D)}function y(_,I,R,P){v();let U=P.attributes,D=R.getAttributes(),N=I.defaultAttributeValues;for(let Z in D){let H=D[Z];if(H.location>=0){let et=U[Z];if(et===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){let W=et.normalized,J=et.itemSize,rt=t.get(et);if(rt===void 0)continue;let St=rt.buffer,X=rt.type,ot=rt.bytesPerElement,ft=X===i.INT||X===i.UNSIGNED_INT||et.gpuType===gh;if(et.isInterleavedBufferAttribute){let ut=et.data,Lt=ut.stride,Ot=et.offset;if(ut.isInstancedInterleavedBuffer){for(let It=0;It<H.locationSize;It++)d(H.location+It,ut.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let It=0;It<H.locationSize;It++)g(H.location+It);i.bindBuffer(i.ARRAY_BUFFER,St);for(let It=0;It<H.locationSize;It++)S(H.location+It,J/H.locationSize,X,W,Lt*ot,(Ot+J/H.locationSize*It)*ot,ft)}else{if(et.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)d(H.location+ut,et.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<H.locationSize;ut++)g(H.location+ut);i.bindBuffer(i.ARRAY_BUFFER,St);for(let ut=0;ut<H.locationSize;ut++)S(H.location+ut,J/H.locationSize,X,W,J*ot,J/H.locationSize*ut*ot,ft)}}else if(N!==void 0){let W=N[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(H.location,W);break;case 3:i.vertexAttrib3fv(H.location,W);break;case 4:i.vertexAttrib4fv(H.location,W);break;default:i.vertexAttrib1fv(H.location,W)}}}}b()}function E(){T();for(let _ in n){let I=n[_];for(let R in I){let P=I[R];for(let U in P)f(P[U].object),delete P[U];delete I[R]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let R in I){let P=I[R];for(let U in P)f(P[U].object),delete P[U];delete I[R]}delete n[_.id]}function x(_){for(let I in n){let R=n[I];if(R[_.id]===void 0)continue;let P=R[_.id];for(let U in P)f(P[U].object),delete P[U];delete R[_.id]}}function T(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function uv(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),e.update(f,n,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let p=0;for(let m=0;m<h;m++)p+=f[m];e.update(p,n,1)}function c(l,f,h,u){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],f[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=f[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Yn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===ro&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==ri&&!T)}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:E,maxSamples:w}}function dv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yi,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,p){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{let b=r?0:n,S=b*4,y=d.clippingState||null;c.value=y,y=f(m,u,S,p);for(let E=0;E!==S;++E)y[E]=e[E];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,p,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let d=p+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,y=p;S!==v;++S,y+=4)o.copy(h[S]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function pv(i){let t=new WeakMap;function e(o,a){return a===el?o.mapping=cr:a===nl&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===nl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var dr=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ir=4,Ku=[.125,.215,.35,.446,.526,.582],gs=20,Dc=new dr,ju=new Tt,Nc=null,Fc=0,Oc=0,Bc=!1,ps=(1+Math.sqrt(5))/2,Ks=1/ps,Qu=[new O(-ps,Ks,0),new O(ps,Ks,0),new O(-Ks,0,ps),new O(Ks,0,ps),new O(0,ps,-Ks),new O(0,ps,Ks),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],da=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,Fc,Oc),this._renderer.xr.enabled=Bc,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:ro,format:Yn,colorSpace:br,depthBuffer:!1},s=tf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mv(r)),this._blurMaterial=gv(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Dc)}_sceneToCubeUV(t,e,n,s){let a=new dn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(ju),f.toneMapping=Zi,f.autoClear=!1;let p=new Ie({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new ee(new Jn,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(ju),v=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):b===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let S=this._cubeSize;Wo(s,b*S,d>2?S:0,S,S),f.setRenderTarget(s),v&&f.render(m,a),f.render(t,a)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===cr||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Dc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qu[(s-r-1)%Qu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ee(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*gs-1),v=r/m,g=isFinite(r)?1+Math.floor(f*v):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let d=[],b=0;for(let x=0;x<gs;++x){let T=x/v,M=Math.exp(-T*T/2);d.push(M),x===0?b+=M:x<g&&(b+=2*M)}for(let x=0;x<d.length;x++)d[x]=d[x]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-n;let y=this._sizeLods[s],E=3*y*(s>S-ir?s-S+ir:0),w=4*(this._cubeSize-y);Wo(e,E,w,3*y,2*y),c.setRenderTarget(e),c.render(h,Dc)}};function mv(i){let t=[],e=[],n=[],s=i,r=i-ir+1+Ku.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ir?c=Ku[o-i+ir-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,m=6,v=3,g=2,d=1,b=new Float32Array(v*m*p),S=new Float32Array(g*m*p),y=new Float32Array(d*m*p);for(let w=0;w<p;w++){let x=w%3*2/3-1,T=w>2?0:-1,M=[x,T,0,x+2/3,T,0,x+2/3,T+1,0,x,T,0,x+2/3,T+1,0,x,T+1,0];b.set(M,v*m*w),S.set(u,g*m*w);let _=[w,w,w,w,w,w];y.set(_,d*m*w)}let E=new Me;E.setAttribute("position",new Re(b,v)),E.setAttribute("uv",new Re(S,g)),E.setAttribute("faceIndex",new Re(y,d)),t.push(E),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tf(i,t,e){let n=new wi(i,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gv(i,t,e){let n=new Float32Array(gs),s=new O(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ef(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function nf(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function vv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===el||c===nl,f=c===cr||c===lr;if(l||f){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new da(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||f&&p&&s(p)?(e===null&&(e=new da(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yv(i,t,e,n){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let v=u.morphAttributes[m];for(let g=0,d=v.length;g<d;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let m in p){let v=p[m];for(let g=0,d=v.length;g<d;g++)t.update(v[g],i.ARRAY_BUFFER)}}function l(h){let u=[],p=h.index,m=h.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let S=0,y=b.length;S<y;S+=3){let E=b[S+0],w=b[S+1],x=b[S+2];u.push(E,w,w,x,x,E)}}else if(m!==void 0){let b=m.array;v=m.version;for(let S=0,y=b.length/3-1;S<y;S+=3){let E=S+0,w=S+1,x=S+2;u.push(E,w,w,x,x,E)}}else return;let g=new(qf(u)?ha:la)(u,1);g.version=v;let d=r.get(h);d&&t.remove(d),r.set(h,g)}function f(h){let u=r.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function _v(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*o,m),e.update(p,n,m))}function f(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,n,1)}function h(u,p,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,v,0,m);let d=0;for(let b=0;b<m;b++)d+=p[b]*v[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Mv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bv(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==h){let M=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*h),x=new ca(w,y,E,h);x.type=ri,x.needsUpdate=!0;let T=S*4;for(let _=0;_<h;_++){let I=g[_],R=d[_],P=b[_],U=y*E*4*_;for(let D=0;D<I.count;D++){let N=D*T;p===!0&&(s.fromBufferAttribute(I,D),w[U+N+0]=s.x,w[U+N+1]=s.y,w[U+N+2]=s.z,w[U+N+3]=0),m===!0&&(s.fromBufferAttribute(R,D),w[U+N+4]=s.x,w[U+N+5]=s.y,w[U+N+6]=s.z,w[U+N+7]=0),v===!0&&(s.fromBufferAttribute(P,D),w[U+N+8]=s.x,w[U+N+9]=s.y,w[U+N+10]=s.z,w[U+N+11]=P.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new qt(y,E)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var pa=class extends Ge{constructor(t,e,n,s,r,o,a,c,l,f=sr){if(f!==sr&&f!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===sr&&(n=ys),n===void 0&&f===ur&&(n=hr),super(null,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$f=new Ge,sf=new pa(1,1),Kf=new ca,jf=new Fl,Qf=new fa,rf=[],of=[],af=new Float32Array(16),cf=new Float32Array(9),lf=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=of[t];e===void 0&&(e=new Int32Array(t),of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),Ze(e,n)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),Ze(e,n)}}function Iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;af.set(n),i.uniformMatrix4fv(this.addr,!1,af),Ze(e,n)}}function Pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sf.compareFunction=Wf,r=sf):r=$f,e.setTexture2D(t||r,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jf,s)}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qf,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kf,s)}function Gv(i){switch(i){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Uv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Wv(i,t){i.uniform1fv(this.addr,t)}function Xv(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function qv(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Yv(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Zv(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jv(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $v(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kv(i,t){i.uniform1iv(this.addr,t)}function jv(i,t){i.uniform2iv(this.addr,t)}function Qv(i,t){i.uniform3iv(this.addr,t)}function tx(i,t){i.uniform4iv(this.addr,t)}function ex(i,t){i.uniform1uiv(this.addr,t)}function nx(i,t){i.uniform2uiv(this.addr,t)}function ix(i,t){i.uniform3uiv(this.addr,t)}function sx(i,t){i.uniform4uiv(this.addr,t)}function rx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$f,r[o])}function ox(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jf,r[o])}function ax(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qf,r[o])}function cx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kf,r[o])}function lx(i){switch(i){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return $v;case 5124:case 35670:return Kv;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return cx}}var zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gv(e.type)}},kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function hf(i,t){i.seq.push(t),i.map[t.id]=t}function hx(i,t,e){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),o=zc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hf(e,l===void 0?new zl(a,i,t):new kl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Vl(a),hf(e,h)),e=h}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function uf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ux=37297,fx=0;function dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ff=new ie;function px(i){fe._getMatrix(ff,fe.workingColorSpace,i);let t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function df(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dx(i.getShaderSource(t),o)}else return s}function mx(i,t){let e=px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gx(i,t){let e;switch(t){case Vp:e="Linear";break;case Hp:e="Reinhard";break;case Gp:e="Cineon";break;case Wp:e="ACESFilmic";break;case qp:e="AgX";break;case Yp:e="Neutral";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xo=new O;function vx(){fe.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function yx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $r(i){return i!==""}function pf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(i){return i.replace(Mx,Sx)}var bx=new Map;function Sx(i,t){let e=se[t];if(e===void 0){let n=bx.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(i){return i.replace(wx,Tx)}function Tx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ax(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ea?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_p?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:t="ENVMAP_MODE_REFRACTION";break}return t}function Rx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case zp:t="ENVMAP_BLENDING_MIX";break;case kp:t="ENVMAP_BLENDING_ADD";break}return t}function Ix(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Px(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ax(e),l=Ex(e),f=Cx(e),h=Rx(e),u=Ix(e),p=xx(e),m=yx(r),v=s.createProgram(),g,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),d.length>0&&(d+=`
`)):(g=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),d=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?se.tonemapping_pars_fragment:"",e.toneMapping!==Zi?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=Hl(o),o=pf(o,e),o=mf(o,e),a=Hl(a),a=pf(a,e),a=mf(a,e),o=gf(o),a=gf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=b+g+o,y=b+d+a,E=uf(s,s.VERTEX_SHADER,S),w=uf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function x(I){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(E).trim(),U=s.getShaderInfoLog(w).trim(),D=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,w);else{let Z=df(s,E,"vertex"),H=df(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+Z+`
`+H)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(P===""||U==="")&&(N=!1);N&&(I.diagnostics={runnable:D,programLog:R,vertexShader:{log:P,prefix:g},fragmentShader:{log:U,prefix:d}})}s.deleteShader(E),s.deleteShader(w),T=new or(s,v),M=_x(s,v)}let T;this.getUniforms=function(){return T===void 0&&x(this),T};let M;this.getAttributes=function(){return M===void 0&&x(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,ux)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var Lx=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}};function Ux(i,t,e,n,s,r,o){let a=new eo,c=new Gl,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,I,R,P){let U=R.fog,D=P.geometry,N=M.isMeshStandardMaterial?R.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),H=Z&&Z.mapping===Ca?Z.image.height:null,et=m[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=W!==void 0?W.length:0,rt=0;D.morphAttributes.position!==void 0&&(rt=1),D.morphAttributes.normal!==void 0&&(rt=2),D.morphAttributes.color!==void 0&&(rt=3);let St,X,ot,ft;if(et){let F=ii[et];St=F.vertexShader,X=F.fragmentShader}else St=M.vertexShader,X=M.fragmentShader,c.update(M),ot=c.getVertexShaderID(M),ft=c.getFragmentShaderID(M);let ut=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,It=P.isBatchedMesh===!0,ue=!!M.map,Ft=!!M.matcap,ae=!!Z,z=!!M.aoMap,rn=!!M.lightMap,re=!!M.bumpMap,Ht=!!M.normalMap,Nt=!!M.displacementMap,me=!!M.emissiveMap,Pt=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,G=M.clearcoat>0,$=M.dispersion>0,tt=M.iridescence>0,j=M.sheen>0,_t=M.transmission>0,ht=A&&!!M.anisotropyMap,xt=G&&!!M.clearcoatMap,Jt=G&&!!M.clearcoatNormalMap,at=G&&!!M.clearcoatRoughnessMap,bt=tt&&!!M.iridescenceMap,Bt=tt&&!!M.iridescenceThicknessMap,Gt=j&&!!M.sheenColorMap,wt=j&&!!M.sheenRoughnessMap,ce=!!M.specularMap,$t=!!M.specularColorMap,Se=!!M.specularIntensityMap,B=_t&&!!M.transmissionMap,dt=_t&&!!M.thicknessMap,Q=!!M.gradientMap,nt=!!M.alphaMap,Mt=M.alphaTest>0,yt=!!M.alphaHash,Kt=!!M.extensions,Ue=Zi;M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let Ke={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:St,fragmentShader:X,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:ft,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:It,batchingColor:It&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:br,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:Ft,envMap:ae,envMapMode:ae&&Z.mapping,envMapCubeUVHeight:H,aoMap:z,lightMap:rn,bumpMap:re,normalMap:Ht,displacementMap:u&&Nt,emissiveMap:me,normalMapObjectSpace:Ht&&M.normalMapType===Kp,normalMapTangentSpace:Ht&&M.normalMapType===Sh,metalnessMap:Pt,roughnessMap:L,anisotropy:A,anisotropyMap:ht,clearcoat:G,clearcoatMap:xt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:at,dispersion:$,iridescence:tt,iridescenceMap:bt,iridescenceThicknessMap:Bt,sheen:j,sheenColorMap:Gt,sheenRoughnessMap:wt,specularMap:ce,specularColorMap:$t,specularIntensityMap:Se,transmission:_t,transmissionMap:B,thicknessMap:dt,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Mi&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:Mt,alphaHash:yt,combine:M.combine,mapUv:ue&&v(M.map.channel),aoMapUv:z&&v(M.aoMap.channel),lightMapUv:rn&&v(M.lightMap.channel),bumpMapUv:re&&v(M.bumpMap.channel),normalMapUv:Ht&&v(M.normalMap.channel),displacementMapUv:Nt&&v(M.displacementMap.channel),emissiveMapUv:me&&v(M.emissiveMap.channel),metalnessMapUv:Pt&&v(M.metalnessMap.channel),roughnessMapUv:L&&v(M.roughnessMap.channel),anisotropyMapUv:ht&&v(M.anisotropyMap.channel),clearcoatMapUv:xt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&v(M.sheenRoughnessMap.channel),specularMapUv:ce&&v(M.specularMap.channel),specularColorMapUv:$t&&v(M.specularColorMap.channel),specularIntensityMapUv:Se&&v(M.specularIntensityMap.channel),transmissionMapUv:B&&v(M.transmissionMap.channel),thicknessMapUv:dt&&v(M.thicknessMap.channel),alphaMapUv:nt&&v(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ht||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ue||nt),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Lt,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===we,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&fe.getTransfer(M.emissiveMap.colorSpace)===we,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===de,flipSided:M.side===tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Kt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&M.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function d(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)_.push(I),_.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(b(_,M),S(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let _=m[M.type],I;if(_){let R=ii[_];I=Sm.clone(R.uniforms)}else I=M.uniforms;return I}function E(M,_){let I;for(let R=0,P=f.length;R<P;R++){let U=f[R];if(U.cacheKey===_){I=U,++I.usedTimes;break}}return I===void 0&&(I=new Px(i,_,M,r),f.push(I)),I}function w(M){if(--M.usedTimes===0){let _=f.indexOf(M);f[_]=f[f.length-1],f.pop(),M.destroy()}}function x(M){c.remove(M)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:x,programs:f,dispose:T}}function Dx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,p,m,v,g){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=v,d.group=g),t++,d}function a(h,u,p,m,v,g){let d=o(h,u,p,m,v,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(h,u,p,m,v,g){let d=o(h,u,p,m,v,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,u){e.length>1&&e.sort(h||Nx),n.length>1&&n.sort(u||xf),s.length>1&&s.sort(u||xf)}function f(){for(let h=t,u=i.length;h<u;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function Fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Tt};break;case"SpotLight":e={position:new O,direction:new O,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vx(i){let t=new Ox,e=Bx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new oe,o=new oe;function a(l){let f=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,m=0,v=0,g=0,d=0,b=0,S=0,y=0,E=0,w=0,x=0;l.sort(kx);for(let M=0,_=l.length;M<_;M++){let I=l[M],R=I.color,P=I.intensity,U=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=R.r*P,h+=R.g*P,u+=R.b*P;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],P);x++}else if(I.isDirectionalLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,H=e.get(I);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=N,p++}else if(I.isSpotLight){let N=t.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(R).multiplyScalar(P),N.distance=U,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[v]=N;let Z=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Z.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[v]=Z.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=D,y++}v++}else if(I.isRectAreaLight){let N=t.get(I);N.color.copy(R).multiplyScalar(P),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=N,g++}else if(I.isPointLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let Z=I.shadow,H=e.get(I);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=t.get(I);N.skyColor.copy(I.color).multiplyScalar(P),N.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[d]=N,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==p||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==d||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==y||T.numSpotMaps!==E||T.numLightProbes!==x)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=x,T.directionalLength=p,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=d,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=y,T.numSpotMaps=E,T.numLightProbes=x,n.version=zx++)}function c(l,f){let h=0,u=0,p=0,m=0,v=0,g=f.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let S=l[d];if(S.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function _f(i){let t=new Vx(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _f(i),t.set(s,[a])):r>=o.length?(a=new _f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xl=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function Xx(i,t,e){let n=new _s,s=new qt,r=new qt,o=new Ee,a=new Xl({depthPacking:$p}),c=new ql,l={},f=e.maxTextureSize,h={[oi]:tn,[tn]:oi,[de]:de},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let d=this.type;this.render=function(w,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Yi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=d!==xi&&this.type===xi,U=d===xi&&this.type!==xi;for(let D=0,N=w.length;D<N;D++){let Z=w[D],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();if(s.multiply(et),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/et.y),s.y=r.y*et.y,H.mapSize.y=r.y)),H.map===null||P===!0||U===!0){let J=this.type!==xi?{minFilter:Rn,magFilter:Rn}:{};H.map!==null&&H.map.dispose(),H.map=new wi(s.x,s.y,J),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let W=H.getViewportCount();for(let J=0;J<W;J++){let rt=H.getViewport(J);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),R.viewport(o),H.updateMatrices(Z,J),n=H.getFrustum(),y(x,T,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===xi&&b(H,T),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,I)};function b(w,x){let T=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wi(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,T,p,v,null)}function S(w,x,T,M){let _=null,I=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)_=I;else if(_=T.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let R=_.uuid,P=x.uuid,U=l[R];U===void 0&&(U={},l[R]=U);let D=U[P];D===void 0&&(D=_.clone(),U[P]=D,x.addEventListener("dispose",E)),_=D}if(_.visible=x.visible,_.wireframe=x.wireframe,M===xi?_.side=x.shadowSide!==null?x.shadowSide:x.side:_.side=x.shadowSide!==null?x.shadowSide:h[x.side],_.alphaMap=x.alphaMap,_.alphaTest=x.alphaTest,_.map=x.map,_.clipShadows=x.clipShadows,_.clippingPlanes=x.clippingPlanes,_.clipIntersection=x.clipIntersection,_.displacementMap=x.displacementMap,_.displacementScale=x.displacementScale,_.displacementBias=x.displacementBias,_.wireframeLinewidth=x.wireframeLinewidth,_.linewidth=x.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=i.properties.get(_);R.light=T}return _}function y(w,x,T,M,_){if(w.visible===!1)return;if(w.layers.test(x.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===xi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let P=t.update(w),U=w.material;if(Array.isArray(U)){let D=P.groups;for(let N=0,Z=D.length;N<Z;N++){let H=D[N],et=U[H.materialIndex];if(et&&et.visible){let W=S(w,et,M,_);w.onBeforeShadow(i,w,x,T,P,W,H),i.renderBufferDirect(T,null,P,W,w,H),w.onAfterShadow(i,w,x,T,P,W,H)}}}else if(U.visible){let D=S(w,U,M,_);w.onBeforeShadow(i,w,x,T,P,D,null),i.renderBufferDirect(T,null,P,D,w,null),w.onAfterShadow(i,w,x,T,P,D,null)}}let R=w.children;for(let P=0,U=R.length;P<U;P++)y(R[P],x,T,M,_)}function E(w){w.target.removeEventListener("dispose",E);for(let T in l){let M=l[T],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var qx={[Zc]:Jc,[$c]:Qc,[Kc]:tl,[ar]:jc,[Jc]:Zc,[Qc]:$c,[tl]:Kc,[jc]:ar};function Yx(i,t){function e(){let B=!1,dt=new Ee,Q=null,nt=new Ee(0,0,0,0);return{setMask:function(Mt){Q!==Mt&&!B&&(i.colorMask(Mt,Mt,Mt,Mt),Q=Mt)},setLocked:function(Mt){B=Mt},setClear:function(Mt,yt,Kt,Ue,Ke){Ke===!0&&(Mt*=Ue,yt*=Ue,Kt*=Ue),dt.set(Mt,yt,Kt,Ue),nt.equals(dt)===!1&&(i.clearColor(Mt,yt,Kt,Ue),nt.copy(dt))},reset:function(){B=!1,Q=null,nt.set(-1,0,0,0)}}}function n(){let B=!1,dt=!1,Q=null,nt=null,Mt=null;return{setReversed:function(yt){if(dt!==yt){let Kt=t.get("EXT_clip_control");dt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Ue=Mt;Mt=null,this.setClear(Ue)}dt=yt},getReversed:function(){return dt},setTest:function(yt){yt?ut(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(yt){Q!==yt&&!B&&(i.depthMask(yt),Q=yt)},setFunc:function(yt){if(dt&&(yt=qx[yt]),nt!==yt){switch(yt){case Zc:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case $c:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Kc:i.depthFunc(i.EQUAL);break;case jc:i.depthFunc(i.GEQUAL);break;case Qc:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=yt}},setLocked:function(yt){B=yt},setClear:function(yt){Mt!==yt&&(dt&&(yt=1-yt),i.clearDepth(yt),Mt=yt)},reset:function(){B=!1,Q=null,nt=null,Mt=null,dt=!1}}}function s(){let B=!1,dt=null,Q=null,nt=null,Mt=null,yt=null,Kt=null,Ue=null,Ke=null;return{setTest:function(F){B||(F?ut(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(F){dt!==F&&!B&&(i.stencilMask(F),dt=F)},setFunc:function(F,it,pt){(Q!==F||nt!==it||Mt!==pt)&&(i.stencilFunc(F,it,pt),Q=F,nt=it,Mt=pt)},setOp:function(F,it,pt){(yt!==F||Kt!==it||Ue!==pt)&&(i.stencilOp(F,it,pt),yt=F,Kt=it,Ue=pt)},setLocked:function(F){B=F},setClear:function(F){Ke!==F&&(i.clearStencil(F),Ke=F)},reset:function(){B=!1,dt=null,Q=null,nt=null,Mt=null,yt=null,Kt=null,Ue=null,Ke=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,p=[],m=null,v=!1,g=null,d=null,b=null,S=null,y=null,E=null,w=null,x=new Tt(0,0,0),T=0,M=!1,_=null,I=null,R=null,P=null,U=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=Z>=2);let et=null,W={},J=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),St=new Ee().fromArray(J),X=new Ee().fromArray(rt);function ot(B,dt,Q,nt){let Mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(B,yt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<Q;Kt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(dt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return yt}let ft={};ft[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(ar),re(!1),Ht(Su),ut(i.CULL_FACE),z(Yi);function ut(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function Lt(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function Ot(B,dt){return h[B]!==dt?(i.bindFramebuffer(B,dt),h[B]=dt,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function It(B,dt){let Q=p,nt=!1;if(B){Q=u.get(dt),Q===void 0&&(Q=[],u.set(dt,Q));let Mt=B.textures;if(Q.length!==Mt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Kt=Mt.length;yt<Kt;yt++)Q[yt]=i.COLOR_ATTACHMENT0+yt;Q.length=Mt.length,nt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Q)}function ue(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let Ft={[ms]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[Sp]:i.FUNC_REVERSE_SUBTRACT};Ft[wp]=i.MIN,Ft[Tp]=i.MAX;let ae={[Ap]:i.ZERO,[Ep]:i.ONE,[Cp]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Ip]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[Fp]:i.ONE_MINUS_CONSTANT_COLOR,[Op]:i.CONSTANT_ALPHA,[Bp]:i.ONE_MINUS_CONSTANT_ALPHA};function z(B,dt,Q,nt,Mt,yt,Kt,Ue,Ke,F){if(B===Yi){v===!0&&(Lt(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),B!==Mp){if(B!==g||F!==M){if((d!==ms||y!==ms)&&(i.blendEquation(i.FUNC_ADD),d=ms,y=ms),F)switch(B){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,S=null,E=null,w=null,x.set(0,0,0),T=0,g=B,M=F}return}Mt=Mt||dt,yt=yt||Q,Kt=Kt||nt,(dt!==d||Mt!==y)&&(i.blendEquationSeparate(Ft[dt],Ft[Mt]),d=dt,y=Mt),(Q!==b||nt!==S||yt!==E||Kt!==w)&&(i.blendFuncSeparate(ae[Q],ae[nt],ae[yt],ae[Kt]),b=Q,S=nt,E=yt,w=Kt),(Ue.equals(x)===!1||Ke!==T)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Ke),x.copy(Ue),T=Ke),g=B,M=!1}function rn(B,dt){B.side===de?Lt(i.CULL_FACE):ut(i.CULL_FACE);let Q=B.side===tn;dt&&(Q=!Q),re(Q),B.blending===Mi&&B.transparent===!1?z(Yi):z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let nt=B.stencilWrite;a.setTest(nt),nt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),me(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function Ht(B){B!==xp?(ut(i.CULL_FACE),B!==I&&(B===Su?i.cullFace(i.BACK):B===yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),I=B}function Nt(B){B!==R&&(N&&i.lineWidth(B),R=B)}function me(B,dt,Q){B?(ut(i.POLYGON_OFFSET_FILL),(P!==dt||U!==Q)&&(i.polygonOffset(dt,Q),P=dt,U=Q)):Lt(i.POLYGON_OFFSET_FILL)}function Pt(B){B?ut(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function L(B){B===void 0&&(B=i.TEXTURE0+D-1),et!==B&&(i.activeTexture(B),et=B)}function A(B,dt,Q){Q===void 0&&(et===null?Q=i.TEXTURE0+D-1:Q=et);let nt=W[Q];nt===void 0&&(nt={type:void 0,texture:void 0},W[Q]=nt),(nt.type!==B||nt.texture!==dt)&&(et!==Q&&(i.activeTexture(Q),et=Q),i.bindTexture(B,dt||ft[B]),nt.type=B,nt.texture=dt)}function G(){let B=W[et];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Gt(B){St.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),St.copy(B))}function wt(B){X.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),X.copy(B))}function ce(B,dt){let Q=l.get(dt);Q===void 0&&(Q=new WeakMap,l.set(dt,Q));let nt=Q.get(B);nt===void 0&&(nt=i.getUniformBlockIndex(dt,B.name),Q.set(B,nt))}function $t(B,dt){let nt=l.get(dt).get(B);c.get(dt)!==nt&&(i.uniformBlockBinding(dt,nt,B.__bindingPointIndex),c.set(dt,nt))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},et=null,W={},h={},u=new WeakMap,p=[],m=null,v=!1,g=null,d=null,b=null,S=null,y=null,E=null,w=null,x=new Tt(0,0,0),T=0,M=!1,_=null,I=null,R=null,P=null,U=null,St.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Lt,bindFramebuffer:Ot,drawBuffers:It,useProgram:ue,setBlending:z,setMaterial:rn,setFlipSided:re,setCullFace:Ht,setLineWidth:Nt,setPolygonOffset:me,setScissorTest:Pt,activeTexture:L,bindTexture:A,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:bt,texImage3D:Bt,updateUBOMapping:ce,uniformBlockBinding:$t,texStorage2D:Jt,texStorage3D:at,texSubImage2D:j,texSubImage3D:_t,compressedTexSubImage2D:ht,compressedTexSubImage3D:xt,scissor:Gt,viewport:wt,reset:Se}}function Mf(i,t,e,n){let s=Zx(n);switch(e){case Bf:return i*t;case kf:return i*t;case Vf:return i*t*2;case yh:return i*t/s.components*s.byteLength;case _h:return i*t/s.components*s.byteLength;case Hf:return i*t*2/s.components*s.byteLength;case Mh:return i*t*2/s.components*s.byteLength;case zf:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case bh:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case rl:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sa:case Al:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gf:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zx(i){switch(i){case Si:case Nf:return{byteLength:1,components:1};case jr:case Ff:case ro:return{byteLength:2,components:1};case vh:case xh:return{byteLength:2,components:4};case ys:case gh:case ri:return{byteLength:4,components:1};case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Jx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,f=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,A){return p?new OffscreenCanvas(L,A):Qr("canvas")}function v(L,A,G){let $=1,tt=Pt(L);if((tt.width>G||tt.height>G)&&($=G/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let j=Math.floor($*tt.width),_t=Math.floor($*tt.height);h===void 0&&(h=m(j,_t));let ht=A?m(j,_t):h;return ht.width=j,ht.height=_t,ht.getContext("2d").drawImage(L,0,0,j,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+_t+")."),ht}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),L;return L}function g(L){return L.generateMipmaps}function d(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,A,G,$,tt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=A;if(A===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),A===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),A===i.RGBA){let _t=tt?Ra:fe.getTransfer($);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=_t===we?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(L,A){let G;return L?A===null||A===ys||A===hr?G=i.DEPTH24_STENCIL8:A===ri?G=i.DEPTH32F_STENCIL8:A===jr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ys||A===hr?G=i.DEPTH_COMPONENT24:A===ri?G=i.DEPTH_COMPONENT32F:A===jr&&(G=i.DEPTH_COMPONENT16),G}function E(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==yn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&f.delete(A)}function x(L){let A=L.target;A.removeEventListener("dispose",x),_(A)}function T(L){let A=n.get(L);if(A.__webglInit===void 0)return;let G=L.source,$=u.get(G);if($){let tt=$[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(L),Object.keys($).length===0&&u.delete(G)}n.remove(L)}function M(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let G=L.source,$=u.get(G);delete $[A.__cacheKey],o.memory.textures--}function _(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let tt=0;tt<A.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)i.deleteFramebuffer(A.__webglFramebuffer[$]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=L.textures;for(let $=0,tt=G.length;$<tt;$++){let j=n.get(G[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(L)}let I=0;function R(){I=0}function P(){let L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function D(L,A){let G=n.get(L);if(L.isVideoTexture&&Nt(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){let $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,L,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function N(L,A){let G=n.get(L);if(L.version>0&&G.__version!==L.version){X(G,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function Z(L,A){let G=n.get(L);if(L.version>0&&G.__version!==L.version){X(G,L,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function H(L,A){let G=n.get(L);if(L.version>0&&G.__version!==L.version){ot(G,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let et={[il]:i.REPEAT,[vs]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},W={[Rn]:i.NEAREST,[Zp]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},J={[jp]:i.NEVER,[sm]:i.ALWAYS,[Qp]:i.LESS,[Wf]:i.LEQUAL,[tm]:i.EQUAL,[im]:i.GEQUAL,[em]:i.GREATER,[nm]:i.NOTEQUAL};function rt(L,A){if(A.type===ri&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===yn||A.magFilter===hc||A.magFilter===To||A.magFilter===xs||A.minFilter===yn||A.minFilter===hc||A.minFilter===To||A.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,et[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,et[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,et[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,W[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,W[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Rn||A.minFilter!==To&&A.minFilter!==xs||A.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function St(L,A){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let $=A.source,tt=u.get($);tt===void 0&&(tt={},u.set($,tt));let j=U(A);if(j!==L.__cacheKey){tt[j]===void 0&&(tt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[j].usedTimes++;let _t=tt[L.__cacheKey];_t!==void 0&&(tt[L.__cacheKey].usedTimes--,_t.usedTimes===0&&M(A)),L.__cacheKey=j,L.__webglTexture=tt[j].texture}return G}function X(L,A,G){let $=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=i.TEXTURE_3D);let tt=St(L,A),j=A.source;e.bindTexture($,L.__webglTexture,i.TEXTURE0+G);let _t=n.get(j);if(j.version!==_t.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let ht=fe.getPrimaries(fe.workingColorSpace),xt=A.colorSpace===Xi?null:fe.getPrimaries(A.colorSpace),Jt=A.colorSpace===Xi||ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let at=v(A.image,!1,s.maxTextureSize);at=me(A,at);let bt=r.convert(A.format,A.colorSpace),Bt=r.convert(A.type),Gt=S(A.internalFormat,bt,Bt,A.colorSpace,A.isVideoTexture);rt($,A);let wt,ce=A.mipmaps,$t=A.isVideoTexture!==!0,Se=_t.__version===void 0||tt===!0,B=j.dataReady,dt=E(A,at);if(A.isDepthTexture)Gt=y(A.format===ur,A.type),Se&&($t?e.texStorage2D(i.TEXTURE_2D,1,Gt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Gt,at.width,at.height,0,bt,Bt,null));else if(A.isDataTexture)if(ce.length>0){$t&&Se&&e.texStorage2D(i.TEXTURE_2D,dt,Gt,ce[0].width,ce[0].height);for(let Q=0,nt=ce.length;Q<nt;Q++)wt=ce[Q],$t?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,wt.width,wt.height,bt,Bt,wt.data):e.texImage2D(i.TEXTURE_2D,Q,Gt,wt.width,wt.height,0,bt,Bt,wt.data);A.generateMipmaps=!1}else $t?(Se&&e.texStorage2D(i.TEXTURE_2D,dt,Gt,at.width,at.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,bt,Bt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,at.width,at.height,0,bt,Bt,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$t&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Gt,ce[0].width,ce[0].height,at.depth);for(let Q=0,nt=ce.length;Q<nt;Q++)if(wt=ce[Q],A.format!==Yn)if(bt!==null)if($t){if(B)if(A.layerUpdates.size>0){let Mt=Mf(wt.width,wt.height,A.format,A.type);for(let yt of A.layerUpdates){let Kt=wt.data.subarray(yt*Mt/wt.data.BYTES_PER_ELEMENT,(yt+1)*Mt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,yt,wt.width,wt.height,1,bt,Kt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,wt.width,wt.height,at.depth,bt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Gt,wt.width,wt.height,at.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,wt.width,wt.height,at.depth,bt,Bt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Gt,wt.width,wt.height,at.depth,0,bt,Bt,wt.data)}else{$t&&Se&&e.texStorage2D(i.TEXTURE_2D,dt,Gt,ce[0].width,ce[0].height);for(let Q=0,nt=ce.length;Q<nt;Q++)wt=ce[Q],A.format!==Yn?bt!==null?$t?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,wt.width,wt.height,bt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Gt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,wt.width,wt.height,bt,Bt,wt.data):e.texImage2D(i.TEXTURE_2D,Q,Gt,wt.width,wt.height,0,bt,Bt,wt.data)}else if(A.isDataArrayTexture)if($t){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Gt,at.width,at.height,at.depth),B)if(A.layerUpdates.size>0){let Q=Mf(at.width,at.height,A.format,A.type);for(let nt of A.layerUpdates){let Mt=at.data.subarray(nt*Q/at.data.BYTES_PER_ELEMENT,(nt+1)*Q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,bt,Bt,Mt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,at.width,at.height,at.depth,0,bt,Bt,at.data);else if(A.isData3DTexture)$t?(Se&&e.texStorage3D(i.TEXTURE_3D,dt,Gt,at.width,at.height,at.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,at.width,at.height,at.depth,0,bt,Bt,at.data);else if(A.isFramebufferTexture){if(Se)if($t)e.texStorage2D(i.TEXTURE_2D,dt,Gt,at.width,at.height);else{let Q=at.width,nt=at.height;for(let Mt=0;Mt<dt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Gt,Q,nt,0,bt,Bt,null),Q>>=1,nt>>=1}}else if(ce.length>0){if($t&&Se){let Q=Pt(ce[0]);e.texStorage2D(i.TEXTURE_2D,dt,Gt,Q.width,Q.height)}for(let Q=0,nt=ce.length;Q<nt;Q++)wt=ce[Q],$t?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,bt,Bt,wt):e.texImage2D(i.TEXTURE_2D,Q,Gt,bt,Bt,wt);A.generateMipmaps=!1}else if($t){if(Se){let Q=Pt(at);e.texStorage2D(i.TEXTURE_2D,dt,Gt,Q.width,Q.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Bt,at)}else e.texImage2D(i.TEXTURE_2D,0,Gt,bt,Bt,at);g(A)&&d($),_t.__version=j.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ot(L,A,G){if(A.image.length!==6)return;let $=St(L,A),tt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);let j=n.get(tt);if(tt.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+G);let _t=fe.getPrimaries(fe.workingColorSpace),ht=A.colorSpace===Xi?null:fe.getPrimaries(A.colorSpace),xt=A.colorSpace===Xi||_t===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Jt=A.isCompressedTexture||A.image[0].isCompressedTexture,at=A.image[0]&&A.image[0].isDataTexture,bt=[];for(let nt=0;nt<6;nt++)!Jt&&!at?bt[nt]=v(A.image[nt],!0,s.maxCubemapSize):bt[nt]=at?A.image[nt].image:A.image[nt],bt[nt]=me(A,bt[nt]);let Bt=bt[0],Gt=r.convert(A.format,A.colorSpace),wt=r.convert(A.type),ce=S(A.internalFormat,Gt,wt,A.colorSpace),$t=A.isVideoTexture!==!0,Se=j.__version===void 0||$===!0,B=tt.dataReady,dt=E(A,Bt);rt(i.TEXTURE_CUBE_MAP,A);let Q;if(Jt){$t&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ce,Bt.width,Bt.height);for(let nt=0;nt<6;nt++){Q=bt[nt].mipmaps;for(let Mt=0;Mt<Q.length;Mt++){let yt=Q[Mt];A.format!==Yn?Gt!==null?$t?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,ce,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,yt.width,yt.height,Gt,wt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,ce,yt.width,yt.height,0,Gt,wt,yt.data)}}}else{if(Q=A.mipmaps,$t&&Se){Q.length>0&&dt++;let nt=Pt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ce,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt[nt].width,bt[nt].height,Gt,wt,bt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ce,bt[nt].width,bt[nt].height,0,Gt,wt,bt[nt].data);for(let Mt=0;Mt<Q.length;Mt++){let Kt=Q[Mt].image[nt].image;$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Kt.width,Kt.height,Gt,wt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,ce,Kt.width,Kt.height,0,Gt,wt,Kt.data)}}else{$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Gt,wt,bt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ce,Gt,wt,bt[nt]);for(let Mt=0;Mt<Q.length;Mt++){let yt=Q[Mt];$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Gt,wt,yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,ce,Gt,wt,yt.image[nt])}}}g(A)&&d(i.TEXTURE_CUBE_MAP),j.__version=tt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ft(L,A,G,$,tt,j){let _t=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),xt=S(G.internalFormat,_t,ht,G.colorSpace),Jt=n.get(A),at=n.get(G);if(at.__renderTarget=A,!Jt.__hasExternalTextures){let bt=Math.max(1,A.width>>j),Bt=Math.max(1,A.height>>j);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,xt,bt,Bt,A.depth,0,_t,ht,null):e.texImage2D(tt,j,xt,bt,Bt,0,_t,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Ht(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,at.__webglTexture,0,re(A)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,at.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(L,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let $=A.depthTexture,tt=$&&$.isDepthTexture?$.type:null,j=y(A.stencilBuffer,tt),_t=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=re(A);Ht(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,j,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,L)}else{let $=A.textures;for(let tt=0;tt<$.length;tt++){let j=$[tt],_t=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),xt=S(j.internalFormat,_t,ht,j.colorSpace),Jt=re(A);G&&Ht(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,xt,A.width,A.height):Ht(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);let tt=$.__webglTexture,j=re(A);if(A.depthTexture.format===sr)Ht(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(A.depthTexture.format===ur)Ht(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ot(L){let A=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let $=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=$}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(A.__webglFramebuffer,L)}else if(G){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=i.createRenderbuffer(),ut(A.__webglDepthbuffer[$],L,!1);else{let tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ut(A.__webglDepthbuffer,L,!1);else{let $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(L,A,G){let $=n.get(L);A!==void 0&&ft($.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ot(L)}function ue(L){let A=L.texture,G=n.get(L),$=n.get(A);L.addEventListener("dispose",x);let tt=L.textures,j=L.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=A.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let xt=0;xt<A.mipmaps.length;xt++)G.__webglFramebuffer[ht][xt]=i.createFramebuffer()}else G.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<A.mipmaps.length;ht++)G.__webglFramebuffer[ht]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_t)for(let ht=0,xt=tt.length;ht<xt;ht++){let Jt=n.get(tt[ht]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Ht(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){let xt=tt[ht];G.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);let Jt=r.convert(xt.format,xt.colorSpace),at=r.convert(xt.type),bt=S(xt.internalFormat,Jt,at,xt.colorSpace,L.isXRRenderTarget===!0),Bt=re(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,bt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),rt(i.TEXTURE_CUBE_MAP,A);for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)ft(G.__webglFramebuffer[ht][xt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else ft(G.__webglFramebuffer[ht],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(A)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ht=0,xt=tt.length;ht<xt;ht++){let Jt=tt[ht],at=n.get(Jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),rt(i.TEXTURE_2D,Jt),ft(G.__webglFramebuffer,L,Jt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),g(Jt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),rt(ht,A),A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)ft(G.__webglFramebuffer[xt],L,A,i.COLOR_ATTACHMENT0,ht,xt);else ft(G.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,ht,0);g(A)&&d(ht),e.unbindTexture()}L.depthBuffer&&Ot(L)}function Ft(L){let A=L.textures;for(let G=0,$=A.length;G<$;G++){let tt=A[G];if(g(tt)){let j=b(L),_t=n.get(tt).__webglTexture;e.bindTexture(j,_t),d(j),e.unbindTexture()}}}let ae=[],z=[];function rn(L){if(L.samples>0){if(Ht(L)===!1){let A=L.textures,G=L.width,$=L.height,tt=i.COLOR_BUFFER_BIT,j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(L),ht=A.length>1;if(ht)for(let xt=0;xt<A.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<A.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Jt=n.get(A[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,tt,i.NEAREST),c===!0&&(ae.length=0,z.length=0,ae.push(i.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(j),z.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let xt=0;xt<A.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Jt=n.get(A[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function re(L){return Math.min(s.maxSamples,L.samples)}function Ht(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Nt(L){let A=o.render.frame;f.get(L)!==A&&(f.set(L,A),L.update())}function me(L,A){let G=L.colorSpace,$=L.format,tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==br&&G!==Xi&&(fe.getTransfer(G)===we?($!==Yn||tt!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=It,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Ht}function $x(i,t){function e(n,s=Xi){let r,o=fe.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===vh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nf)return i.BYTE;if(n===Ff)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===ro)return i.HALF_FLOAT;if(n===Bf)return i.ALPHA;if(n===zf)return i.RGB;if(n===Yn)return i.RGBA;if(n===kf)return i.LUMINANCE;if(n===Vf)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===yh)return i.RED;if(n===_h)return i.RED_INTEGER;if(n===Hf)return i.RG;if(n===Mh)return i.RG_INTEGER;if(n===bh)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===hl)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl||n===_l||n===Ml||n===bl||n===Sl||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===Al||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gf||n===Cl||n===Rl||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kx={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),d=this._getHandJoint(l,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,p=null,m=null,v=new Zl,g=e.getContextAttributes(),d=null,b=null,S=[],y=[],E=new qt,w=null,x=new dn;x.viewport=new Ee;let T=new dn;T.viewport=new Ee;let M=[x,T],_=new Yl,I=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ot=S[X];return ot===void 0&&(ot=new Kr,S[X]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(X){let ot=S[X];return ot===void 0&&(ot=new Kr,S[X]=ot),ot.getGripSpace()},this.getHand=function(X){let ot=S[X];return ot===void 0&&(ot=new Kr,S[X]=ot),ot.getHandSpace()};function P(X){let ot=y.indexOf(X.inputSource);if(ot===-1)return;let ft=S[ot];ft!==void 0&&(ft.update(X.inputSource,X.frame,l||o),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",D);for(let X=0;X<S.length;X++){let ot=y[X];ot!==null&&(y[X]=null,S[X].disconnect(ot))}I=null,R=null,v.reset(),t.setRenderTarget(d),p=null,u=null,h=null,s=null,b=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new wi(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,ft=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?ur:sr,ft=g.stencil?hr:ys);let Lt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new wi(u.textureWidth,u.textureHeight,{format:Yn,type:Si,depthTexture:new pa(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function D(X){for(let ot=0;ot<X.removed.length;ot++){let ft=X.removed[ot],ut=y.indexOf(ft);ut>=0&&(y[ut]=null,S[ut].disconnect(ft))}for(let ot=0;ot<X.added.length;ot++){let ft=X.added[ot],ut=y.indexOf(ft);if(ut===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=y.length){y.push(ft),ut=Ot;break}else if(y[Ot]===null){y[Ot]=ft,ut=Ot;break}if(ut===-1)break}let Lt=S[ut];Lt&&Lt.connect(ft)}}let N=new O,Z=new O;function H(X,ot,ft){N.setFromMatrixPosition(ot.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);let ut=N.distanceTo(Z),Lt=ot.projectionMatrix.elements,Ot=ft.projectionMatrix.elements,It=Lt[14]/(Lt[10]-1),ue=Lt[14]/(Lt[10]+1),Ft=(Lt[9]+1)/Lt[5],ae=(Lt[9]-1)/Lt[5],z=(Lt[8]-1)/Lt[0],rn=(Ot[8]+1)/Ot[0],re=It*z,Ht=It*rn,Nt=ut/(-z+rn),me=Nt*-z;if(ot.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(me),X.translateZ(Nt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Lt[10]===-1)X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Pt=It+Nt,L=ue+Nt,A=re-me,G=Ht+(ut-me),$=Ft*ue/L*Pt,tt=ae*ue/L*Pt;X.projectionMatrix.makePerspective(A,G,$,tt,Pt,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function et(X,ot){ot===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ot.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ot=X.near,ft=X.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),_.near=T.near=x.near=ot,_.far=T.far=x.far=ft,(I!==_.near||R!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,R=_.far),x.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,_.layers.mask=x.layers.mask|T.layers.mask;let ut=X.parent,Lt=_.cameras;et(_,ut);for(let Ot=0;Ot<Lt.length;Ot++)et(Lt[Ot],ut);Lt.length===2?H(_,x,T):_.projectionMatrix.copy(x.projectionMatrix),W(X,_,ut)};function W(X,ot,ft){ft===null?X.matrix.copy(ot.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(ot.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ul*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let J=null;function rt(X,ot){if(f=ot.getViewerPose(l||o),m=ot,f!==null){let ft=f.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let ut=!1;ft.length!==_.cameras.length&&(_.cameras.length=0,ut=!0);for(let Ot=0;Ot<ft.length;Ot++){let It=ft[Ot],ue=null;if(p!==null)ue=p.getViewport(It);else{let ae=h.getViewSubImage(u,It);ue=ae.viewport,Ot===0&&(t.setRenderTargetTextures(b,ae.colorTexture,u.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(b))}let Ft=M[Ot];Ft===void 0&&(Ft=new dn,Ft.layers.enable(Ot),Ft.viewport=new Ee,M[Ot]=Ft),Ft.matrix.fromArray(It.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(It.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(ue.x,ue.y,ue.width,ue.height),Ot===0&&(_.matrix.copy(Ft.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ut===!0&&_.cameras.push(Ft)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Ot=h.getDepthInformation(ft[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,s.renderState)}}for(let ft=0;ft<S.length;ft++){let ut=y[ft],Lt=S[ft];ut!==null&&Lt!==void 0&&Lt.update(ut,ot,l||o)}J&&J(X,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let St=new Jf;St.setAnimationLoop(rt),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},ds=new gn,ty=new oe;function ey(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Zf(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,b,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),f(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,b,S):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===tn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===tn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let b=t.get(d),S=b.envMap,y=b.envMapRotation;S&&(g.envMap.value=S,ds.copy(y),ds.x*=-1,ds.y*=-1,ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(ds)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,b,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let b=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let y=S.program;n.uniformBlockBinding(b,y)}function l(b,S){let y=s[b.id];y===void 0&&(m(b),y=f(b),s[b.id]=y,b.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(b,E);let w=t.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function f(b){let S=h();b.__bindingPointIndex=S;let y=i.createBuffer(),E=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let S=s[b.id],y=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let T=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,_=T.length;M<_;M++){let I=T[M];if(p(I,w,M,E)===!0){let R=I.__offset,P=Array.isArray(I.value)?I.value:[I.value],U=0;for(let D=0;D<P.length;D++){let N=P[D],Z=v(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,R+U,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,S,y,E){let w=b.value,x=S+"_"+y;if(E[x]===void 0)return typeof w=="number"||typeof w=="boolean"?E[x]=w:E[x]=w.clone(),!0;{let T=E[x];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[x]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(b){let S=b.uniforms,y=0,E=16;for(let x=0,T=S.length;x<T;x++){let M=Array.isArray(S[x])?S[x]:[S[x]];for(let _=0,I=M.length;_<I;_++){let R=M[_],P=Array.isArray(R.value)?R.value:[R.value];for(let U=0,D=P.length;U<D;U++){let N=P[U],Z=v(N),H=y%E,et=H%Z.boundary,W=H+et;y+=et,W!==0&&E-W<Z.storage&&(y+=E-W),R.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=Z.storage}}}let w=y%E;return w>0&&(y+=E-w),b.__size=y,b.__cache={},this}function v(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){let S=b.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ma=class{constructor(t={}){let{canvas:e=om(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,d=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=Zi,this.toneMappingExposure=1;let y=this,E=!1,w=0,x=0,T=null,M=-1,_=null,I=new Ee,R=new Ee,P=null,U=new Tt(0),D=0,N=e.width,Z=e.height,H=1,et=null,W=null,J=new Ee(0,0,N,Z),rt=new Ee(0,0,N,Z),St=!1,X=new _s,ot=!1,ft=!1,ut=new oe,Lt=new oe,Ot=new O,It=new Ee,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function ae(){return T===null?H:1}let z=n;function rn(C,k){return e.getContext(C,k)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ph}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let k="webgl2";if(z=rn(k,C),z===null)throw rn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,Ht,Nt,me,Pt,L,A,G,$,tt,j,_t,ht,xt,Jt,at,bt,Bt,Gt,wt,ce,$t,Se,B;function dt(){re=new xv(z),re.init(),$t=new $x(z,re),Ht=new fv(z,re,t,$t),Nt=new Yx(z,re),Ht.reverseDepthBuffer&&u&&Nt.buffers.depth.setReversed(!0),me=new Mv(z),Pt=new Dx,L=new Jx(z,re,Nt,Pt,Ht,$t,me),A=new pv(y),G=new vv(y),$=new Cm(z),Se=new hv(z,$),tt=new yv(z,$,me,Se),j=new Sv(z,tt,$,me),Gt=new bv(z,Ht,L),at=new dv(Pt),_t=new Ux(y,A,G,re,Ht,Se,at),ht=new ey(y,Pt),xt=new Fx,Jt=new Hx(re),Bt=new lv(y,A,G,Nt,j,p,c),bt=new Xx(y,j,Ht),B=new ny(z,me,Ht,Nt),wt=new uv(z,re,me),ce=new _v(z,re,me),me.programs=_t.programs,y.capabilities=Ht,y.extensions=re,y.properties=Pt,y.renderLists=xt,y.shadowMap=bt,y.state=Nt,y.info=me}dt();let Q=new Jl(y,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(N,Z,!1))},this.getSize=function(C){return C.set(N,Z)},this.setSize=function(C,k,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,Z=k,e.width=Math.floor(C*H),e.height=Math.floor(k*H),q===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(N*H,Z*H).floor()},this.setDrawingBufferSize=function(C,k,q){N=C,Z=k,H=q,e.width=Math.floor(C*q),e.height=Math.floor(k*q),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,k,q,Y){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,k,q,Y),Nt.viewport(I.copy(J).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(rt)},this.setScissor=function(C,k,q,Y){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,k,q,Y),Nt.scissor(R.copy(rt).multiplyScalar(H).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(C){Nt.setScissorTest(St=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(C=!0,k=!0,q=!0){let Y=0;if(C){let V=!1;if(T!==null){let lt=T.texture.format;V=lt===bh||lt===Mh||lt===_h}if(V){let lt=T.texture.type,mt=lt===Si||lt===ys||lt===jr||lt===hr||lt===vh||lt===xh,Et=Bt.getClearColor(),Ct=Bt.getClearAlpha(),Xt=Et.r,Zt=Et.g,At=Et.b;mt?(m[0]=Xt,m[1]=Zt,m[2]=At,m[3]=Ct,z.clearBufferuiv(z.COLOR,0,m)):(v[0]=Xt,v[1]=Zt,v[2]=At,v[3]=Ct,z.clearBufferiv(z.COLOR,0,v))}else Y|=z.COLOR_BUFFER_BIT}k&&(Y|=z.DEPTH_BUFFER_BIT),q&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),Jt.dispose(),Pt.dispose(),A.dispose(),G.dispose(),j.dispose(),Se.dispose(),B.dispose(),_t.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Vt),Q.removeEventListener("sessionend",Ut),he.stop()};function nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=me.autoReset,k=bt.enabled,q=bt.autoUpdate,Y=bt.needsUpdate,V=bt.type;dt(),me.autoReset=C,bt.enabled=k,bt.autoUpdate=q,bt.needsUpdate=Y,bt.type=V}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Kt(C){let k=C.target;k.removeEventListener("dispose",Kt),Ue(k)}function Ue(C){Ke(C),Pt.remove(C)}function Ke(C){let k=Pt.get(C).programs;k!==void 0&&(k.forEach(function(q){_t.releaseProgram(q)}),C.isShaderMaterial&&_t.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,q,Y,V,lt){k===null&&(k=ue);let mt=V.isMesh&&V.matrixWorld.determinant()<0,Et=Tn(C,k,q,Y,V);Nt.setMaterial(Y,mt);let Ct=q.index,Xt=1;if(Y.wireframe===!0){if(Ct=tt.getWireframeAttribute(q),Ct===void 0)return;Xt=2}let Zt=q.drawRange,At=q.attributes.position,ge=Zt.start*Xt,Ce=(Zt.start+Zt.count)*Xt;lt!==null&&(ge=Math.max(ge,lt.start*Xt),Ce=Math.min(Ce,(lt.start+lt.count)*Xt)),Ct!==null?(ge=Math.max(ge,0),Ce=Math.min(Ce,Ct.count)):At!=null&&(ge=Math.max(ge,0),Ce=Math.min(Ce,At.count));let Pe=Ce-ge;if(Pe<0||Pe===1/0)return;Se.setup(V,Y,Et,q,Ct);let xn,ye=wt;if(Ct!==null&&(xn=$.get(Ct),ye=ce,ye.setIndex(xn)),V.isMesh)Y.wireframe===!0?(Nt.setLineWidth(Y.wireframeLinewidth*ae()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(V.isLine){let Dt=Y.linewidth;Dt===void 0&&(Dt=1),Nt.setLineWidth(Dt*ae()),V.isLineSegments?ye.setMode(z.LINES):V.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else V.isPoints?ye.setMode(z.POINTS):V.isSprite&&ye.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ye.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ye.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Dt=V._multiDrawStarts,fi=V._multiDrawCounts,_e=V._multiDrawCount,Gn=Ct?$.get(Ct).bytesPerElement:1,Os=Pt.get(Y).currentProgram.getUniforms();for(let An=0;An<_e;An++)Os.setValue(z,"_gl_DrawID",An),ye.render(Dt[An]/Gn,fi[An])}else if(V.isInstancedMesh)ye.renderInstances(ge,Pe,V.count);else if(q.isInstancedBufferGeometry){let Dt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,fi=Math.min(q.instanceCount,Dt);ye.renderInstances(ge,Pe,fi)}else ye.render(ge,Pe)};function F(C,k,q){C.transparent===!0&&C.side===de&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,Wt(C,k,q),C.side=oi,C.needsUpdate=!0,Wt(C,k,q),C.side=de):Wt(C,k,q)}this.compile=function(C,k,q=null){q===null&&(q=C),d=Jt.get(q),d.init(k),S.push(d),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),C!==q&&C.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let Y=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let lt=V.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){let Et=lt[mt];F(Et,q,V),Y.add(Et)}else F(lt,q,V),Y.add(lt)}),S.pop(),d=null,Y},this.compileAsync=function(C,k,q=null){let Y=this.compile(C,k,q);return new Promise(V=>{function lt(){if(Y.forEach(function(mt){Pt.get(mt).currentProgram.isReady()&&Y.delete(mt)}),Y.size===0){V(C);return}setTimeout(lt,10)}re.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let it=null;function pt(C){it&&it(C)}function Vt(){he.stop()}function Ut(){he.start()}let he=new Jf;he.setAnimationLoop(pt),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(C){it=C,Q.setAnimationLoop(C),C===null?he.stop():he.start()},Q.addEventListener("sessionstart",Vt),Q.addEventListener("sessionend",Ut),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(k),k=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,k,T),d=Jt.get(C,S.length),d.init(k),S.push(d),Lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(Lt),ft=this.localClippingEnabled,ot=at.init(this.clippingPlanes,ft),g=xt.get(C,b.length),g.init(),b.push(g),Q.enabled===!0&&Q.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&ne(lt,k,-1/0,y.sortObjects)}ne(C,k,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(et,W),Ft=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ft&&Bt.addToRenderList(g,C),this.info.render.frame++,ot===!0&&at.beginShadows();let q=d.state.shadowsArray;bt.render(q,C,k),ot===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,V=g.transmissive;if(d.setupLights(),k.isArrayCamera){let lt=k.cameras;if(V.length>0)for(let mt=0,Et=lt.length;mt<Et;mt++){let Ct=lt[mt];ze(Y,V,C,Ct)}Ft&&Bt.render(C);for(let mt=0,Et=lt.length;mt<Et;mt++){let Ct=lt[mt];te(g,C,Ct,Ct.viewport)}}else V.length>0&&ze(Y,V,C,k),Ft&&Bt.render(C),te(g,C,k);T!==null&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(y,C,k),Se.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(d=S[S.length-1],ot===!0&&at.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ne(C,k,q,Y){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){Y&&It.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);let mt=j.update(C),Et=C.material;Et.visible&&g.push(C,mt,Et,q,It.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let mt=j.update(C),Et=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),It.copy(C.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),It.copy(mt.boundingSphere.center)),It.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(Et)){let Ct=mt.groups;for(let Xt=0,Zt=Ct.length;Xt<Zt;Xt++){let At=Ct[Xt],ge=Et[At.materialIndex];ge&&ge.visible&&g.push(C,mt,ge,q,It.z,At)}}else Et.visible&&g.push(C,mt,Et,q,It.z,null)}}let lt=C.children;for(let mt=0,Et=lt.length;mt<Et;mt++)ne(lt[mt],k,q,Y)}function te(C,k,q,Y){let V=C.opaque,lt=C.transmissive,mt=C.transparent;d.setupLightsView(q),ot===!0&&at.setGlobalState(y.clippingPlanes,q),Y&&Nt.viewport(I.copy(Y)),V.length>0&&kt(V,k,q),lt.length>0&&kt(lt,k,q),mt.length>0&&kt(mt,k,q),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function ze(C,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new wi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ro:Si,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let lt=d.state.transmissionRenderTarget[Y.id],mt=Y.viewport||I;lt.setSize(mt.z,mt.w);let Et=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(U),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),Ft&&Bt.render(q);let Ct=y.toneMapping;y.toneMapping=Zi;let Xt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),ot===!0&&at.setGlobalState(y.clippingPlanes,Y),kt(C,q,Y),L.updateMultisampleRenderTarget(lt),L.updateRenderTargetMipmap(lt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let At=0,ge=k.length;At<ge;At++){let Ce=k[At],Pe=Ce.object,xn=Ce.geometry,ye=Ce.material,Dt=Ce.group;if(ye.side===de&&Pe.layers.test(Y.layers)){let fi=ye.side;ye.side=tn,ye.needsUpdate=!0,st(Pe,q,Y,xn,ye,Dt),ye.side=fi,ye.needsUpdate=!0,Zt=!0}}Zt===!0&&(L.updateMultisampleRenderTarget(lt),L.updateRenderTargetMipmap(lt))}y.setRenderTarget(Et),y.setClearColor(U,D),Xt!==void 0&&(Y.viewport=Xt),y.toneMapping=Ct}function kt(C,k,q){let Y=k.isScene===!0?k.overrideMaterial:null;for(let V=0,lt=C.length;V<lt;V++){let mt=C[V],Et=mt.object,Ct=mt.geometry,Xt=Y===null?mt.material:Y,Zt=mt.group;Et.layers.test(q.layers)&&st(Et,k,q,Ct,Xt,Zt)}}function st(C,k,q,Y,V,lt){C.onBeforeRender(y,k,q,Y,V,lt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,k,q,Y,C,lt),V.transparent===!0&&V.side===de&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,y.renderBufferDirect(q,k,Y,V,C,lt),V.side=oi,V.needsUpdate=!0,y.renderBufferDirect(q,k,Y,V,C,lt),V.side=de):y.renderBufferDirect(q,k,Y,V,C,lt),C.onAfterRender(y,k,q,Y,V,lt)}function Wt(C,k,q){k.isScene!==!0&&(k=ue);let Y=Pt.get(C),V=d.state.lights,lt=d.state.shadowsArray,mt=V.state.version,Et=_t.getParameters(C,V.state,lt,k,q),Ct=_t.getProgramCacheKey(Et),Xt=Y.programs;Y.environment=C.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(C.isMeshStandardMaterial?G:A).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",Kt),Xt=new Map,Y.programs=Xt);let Zt=Xt.get(Ct);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===mt)return on(C,Et),Zt}else Et.uniforms=_t.getUniforms(C),C.onBeforeCompile(Et,y),Zt=_t.acquireProgram(Et,Ct),Xt.set(Ct,Zt),Y.uniforms=Et.uniforms;let At=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(At.clippingPlanes=at.uniform),on(C,Et),Y.needsLights=Fr(C),Y.lightsStateVersion=mt,Y.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.directionalShadowMap.value=V.state.directionalShadowMap,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotShadowMap.value=V.state.spotShadowMap,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMap.value=V.state.pointShadowMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function zt(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=or.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function on(C,k){let q=Pt.get(C);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Tn(C,k,q,Y,V){k.isScene!==!0&&(k=ue),L.resetTextureUnits();let lt=k.fog,mt=Y.isMeshStandardMaterial?k.environment:null,Et=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:br,Ct=(Y.isMeshStandardMaterial?G:A).get(Y.envMap||mt),Xt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Zt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!q.morphAttributes.position,ge=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color,Pe=Zi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Pe=y.toneMapping);let xn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=xn!==void 0?xn.length:0,Dt=Pt.get(Y),fi=d.state.lights;if(ot===!0&&(ft===!0||C!==_)){let Fn=C===_&&Y.id===M;at.setState(Y,C,Fn)}let _e=!1;Y.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==fi.state.version||Dt.outputColorSpace!==Et||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==Ct||Y.fog===!0&&Dt.fog!==lt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==at.numPlanes||Dt.numIntersection!==at.numIntersection)||Dt.vertexAlphas!==Xt||Dt.vertexTangents!==Zt||Dt.morphTargets!==At||Dt.morphNormals!==ge||Dt.morphColors!==Ce||Dt.toneMapping!==Pe||Dt.morphTargetsCount!==ye)&&(_e=!0):(_e=!0,Dt.__version=Y.version);let Gn=Dt.currentProgram;_e===!0&&(Gn=Wt(Y,k,V));let Os=!1,An=!1,Or=!1,Le=Gn.getUniforms(),ni=Dt.uniforms;if(Nt.useProgram(Gn.program)&&(Os=!0,An=!0,Or=!0),Y.id!==M&&(M=Y.id,An=!0),Os||_!==C){Nt.buffers.depth.getReversed()?(ut.copy(C.projectionMatrix),cm(ut),lm(ut),Le.setValue(z,"projectionMatrix",ut)):Le.setValue(z,"projectionMatrix",C.projectionMatrix),Le.setValue(z,"viewMatrix",C.matrixWorldInverse);let Oi=Le.map.cameraPosition;Oi!==void 0&&Oi.setValue(z,Ot.setFromMatrixPosition(C.matrixWorld)),Ht.logarithmicDepthBuffer&&Le.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Le.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,An=!0,Or=!0)}if(V.isSkinnedMesh){Le.setOptional(z,V,"bindMatrix"),Le.setOptional(z,V,"bindMatrixInverse");let Fn=V.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Le.setValue(z,"boneTexture",Fn.boneTexture,L))}V.isBatchedMesh&&(Le.setOptional(z,V,"batchingTexture"),Le.setValue(z,"batchingTexture",V._matricesTexture,L),Le.setOptional(z,V,"batchingIdTexture"),Le.setValue(z,"batchingIdTexture",V._indirectTexture,L),Le.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&Le.setValue(z,"batchingColorTexture",V._colorsTexture,L));let Br=q.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Gt.update(V,q,Gn),(An||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,Le.setValue(z,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ni.envMap.value=Ct,ni.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(ni.envMapIntensity.value=k.environmentIntensity),An&&(Le.setValue(z,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&je(ni,Or),lt&&Y.fog===!0&&ht.refreshFogUniforms(ni,lt),ht.refreshMaterialUniforms(ni,Y,H,Z,d.state.transmissionRenderTarget[C.id]),or.upload(z,zt(Dt),ni,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(or.upload(z,zt(Dt),ni,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Le.setValue(z,"center",V.center),Le.setValue(z,"modelViewMatrix",V.modelViewMatrix),Le.setValue(z,"normalMatrix",V.normalMatrix),Le.setValue(z,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Fn=Y.uniformsGroups;for(let Oi=0,Bi=Fn.length;Oi<Bi;Oi++){let bu=Fn[Oi];B.update(bu,Gn),B.bind(bu,Gn)}}return Gn}function je(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Fr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,k,q){Pt.get(C.texture).__webglTexture=k,Pt.get(C.depthTexture).__webglTexture=q;let Y=Pt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){let q=Pt.get(C);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,q=0){T=C,w=k,x=q;let Y=!0,V=null,lt=!1,mt=!1;if(C){let Ct=Pt.get(C);if(Ct.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(z.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Ct.__hasExternalTextures)L.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let At=C.depthTexture;if(Ct.__boundDepthTexture!==At){if(At!==null&&Pt.has(At)&&(C.width!==At.image.width||C.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(mt=!0);let Zt=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[k])?V=Zt[k][q]:V=Zt[k],lt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?V=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?V=Zt[q]:V=Zt,I.copy(C.viewport),R.copy(C.scissor),P=C.scissorTest}else I.copy(J).multiplyScalar(H).floor(),R.copy(rt).multiplyScalar(H).floor(),P=St;if(Nt.bindFramebuffer(z.FRAMEBUFFER,V)&&Y&&Nt.drawBuffers(C,V),Nt.viewport(I),Nt.scissor(R),Nt.setScissorTest(P),lt){let Ct=Pt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,q)}else if(mt){let Ct=Pt.get(C.texture),Xt=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.__webglTexture,q||0,Xt)}M=-1},this.readRenderTargetPixels=function(C,k,q,Y,V,lt,mt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){Nt.bindFramebuffer(z.FRAMEBUFFER,Et);try{let Ct=C.texture,Xt=Ct.format,Zt=Ct.type;if(!Ht.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-Y&&q>=0&&q<=C.height-V&&z.readPixels(k,q,Y,V,$t.convert(Xt),$t.convert(Zt),lt)}finally{let Ct=T!==null?Pt.get(T).__webglFramebuffer:null;Nt.bindFramebuffer(z.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(C,k,q,Y,V,lt,mt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){let Ct=C.texture,Xt=Ct.format,Zt=Ct.type;if(!Ht.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-Y&&q>=0&&q<=C.height-V){Nt.bindFramebuffer(z.FRAMEBUFFER,Et);let At=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.bufferData(z.PIXEL_PACK_BUFFER,lt.byteLength,z.STREAM_READ),z.readPixels(k,q,Y,V,$t.convert(Xt),$t.convert(Zt),0);let ge=T!==null?Pt.get(T).__webglFramebuffer:null;Nt.bindFramebuffer(z.FRAMEBUFFER,ge);let Ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await am(z,Ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,lt),z.deleteBuffer(At),z.deleteSync(Ce),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,q=0){C.isTexture!==!0&&(Jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);let Y=Math.pow(2,-q),V=Math.floor(C.image.width*Y),lt=Math.floor(C.image.height*Y),mt=k!==null?k.x:0,Et=k!==null?k.y:0;L.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,mt,Et,V,lt),Nt.unbindTexture()},this.copyTextureToTexture=function(C,k,q=null,Y=null,V=0){C.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],k=arguments[2],V=arguments[3]||0,q=null);let lt,mt,Et,Ct,Xt,Zt,At,ge,Ce,Pe=C.isCompressedTexture?C.mipmaps[V]:C.image;q!==null?(lt=q.max.x-q.min.x,mt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,Xt=q.min.y,Zt=q.isBox3?q.min.z:0):(lt=Pe.width,mt=Pe.height,Et=Pe.depth||1,Ct=0,Xt=0,Zt=0),Y!==null?(At=Y.x,ge=Y.y,Ce=Y.z):(At=0,ge=0,Ce=0);let xn=$t.convert(k.format),ye=$t.convert(k.type),Dt;k.isData3DTexture?(L.setTexture3D(k,0),Dt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Dt=z.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Dt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let fi=z.getParameter(z.UNPACK_ROW_LENGTH),_e=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Gn=z.getParameter(z.UNPACK_SKIP_PIXELS),Os=z.getParameter(z.UNPACK_SKIP_ROWS),An=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ct),z.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Zt);let Or=C.isDataArrayTexture||C.isData3DTexture,Le=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ni=Pt.get(C),Br=Pt.get(k),Fn=Pt.get(ni.__renderTarget),Oi=Pt.get(Br.__renderTarget);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Bi=0;Bi<Et;Bi++)Or&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,V,Zt+Bi),C.isDepthTexture?(Le&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.get(k).__webglTexture,V,Ce+Bi),z.blitFramebuffer(Ct,Xt,lt,mt,At,ge,lt,mt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Le?z.copyTexSubImage3D(Dt,V,At,ge,Ce+Bi,Ct,Xt,lt,mt):z.copyTexSubImage2D(Dt,V,At,ge,Ce+Bi,Ct,Xt,lt,mt);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Le?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Dt,V,At,ge,Ce,lt,mt,Et,xn,ye,Pe.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Dt,V,At,ge,Ce,lt,mt,Et,xn,Pe.data):z.texSubImage3D(Dt,V,At,ge,Ce,lt,mt,Et,xn,ye,Pe):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,V,At,ge,lt,mt,xn,ye,Pe.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,V,At,ge,Pe.width,Pe.height,xn,Pe.data):z.texSubImage2D(z.TEXTURE_2D,V,At,ge,lt,mt,xn,ye,Pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,fi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Gn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Os),z.pixelStorei(z.UNPACK_SKIP_IMAGES,An),V===0&&k.generateMipmaps&&z.generateMipmap(Dt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(C,k,q=null,Y=null,V=0){return C.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],k=arguments[3],V=arguments[4]||0),Jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,q,Y,V)},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Nt.unbindTexture()},this.resetState=function(){w=0,x=0,T=null,Nt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}},ga=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ms=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new O,Ti=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bs=class extends ai{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,Gr=new O,Qs=new O,tr=new O,er=new qt,Wr=new qt,td=new oe,qo=new O,Xr=new O,Yo=new O,bf=new qt,kc=new qt,Sf=new qt,mr=class extends ke{constructor(t=new bs){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ms(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Ti(n,3,0,!1)),js.setAttribute("uv",new Ti(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Zo(qo.set(-.5,-.5,0),tr,o,Qs,s,r),Zo(Xr.set(.5,-.5,0),tr,o,Qs,s,r),Zo(Yo.set(.5,.5,0),tr,o,Qs,s,r),bf.set(0,0),kc.set(1,0),Sf.set(1,1);let a=t.ray.intersectTriangle(qo,Xr,Yo,!1,Gr);if(a===null&&(Zo(Xr.set(-.5,.5,0),tr,o,Qs,s,r),kc.set(0,1),a=t.ray.intersectTriangle(qo,Yo,Xr,!1,Gr),a===null))return;let c=t.ray.origin.distanceTo(Gr);c<t.near||c>t.far||e.push({distance:c,point:Gr.clone(),uv:qi.getInterpolation(Gr,qo,Xr,Yo,bf,kc,Sf,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Zo(i,t,e,n,s,r){er.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*er.x-s*er.y,Wr.y=s*er.x+r*er.y):Wr.copy(er),i.copy(t),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(td)}var $l=class extends Ge{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Rn,f=Rn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new oe,wf=new oe,Jo=[],Tf=new Zn,iy=new oe,qr=new ee,Yr=new ji,Ai=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Tf.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Yr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),wf.multiplyMatrices(n,nr),qr.matrixWorld=wf,qr.raycast(t,Jo);for(let o=0,a=Jo.length;o<a;o++){let c=Jo[o];c.instanceId=r,c.object=this,e.push(c)}Jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $l(new Float32Array(s*this.count),s,this.count,yh,ri));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Kl=class extends ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Af=new oe,jl=new to,$o=new ji,Ko=new O,xa=class extends ke{constructor(t=new Me,e=new Kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;Af.copy(s).invert(),jl.copy(t.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=u,v=p;m<v;m++){let g=l.getX(m);Ko.fromBufferAttribute(h,g),Ef(Ko,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=u,v=p;m<v;m++)Ko.fromBufferAttribute(h,m),Ef(Ko,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ef(i,t,e,n,s,r,o){let a=jl.distanceSqToPoint(i);if(a<e){let c=new O;jl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ya=class extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:yn,this.magFilter=r!==void 0?r:yn,this.generateMipmaps=!1;let f=this;function h(){f.needsUpdate=!0,t.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var ci=class extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ql=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],u=n[s+1]-f,p=(o-f)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new qt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],o=[],a=new O,c=new oe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(fn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(fn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Th(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,p=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,p*=f,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jo=new O,Vc=new Th,Hc=new Th,Gc=new Th,_a=class extends Ql{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),l=jo);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Vc.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,m,v,g),Hc.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,m,v,g),Gc.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),Hc.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Gc.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(Vc.calc(c),Hc.calc(c),Gc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var no=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,f=new qt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=n+h/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bn=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],p=[],m=0,v=[],g=n/2,d=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(p,2));function b(){let y=new O,E=new O,w=0,x=(e-t)/n;for(let T=0;T<=r;T++){let M=[],_=T/r,I=_*(e-t)+t;for(let R=0;R<=s;R++){let P=R/s,U=P*c+a,D=Math.sin(U),N=Math.cos(U);E.x=I*D,E.y=-_*n+g,E.z=I*N,h.push(E.x,E.y,E.z),y.set(D,x,N).normalize(),u.push(y.x,y.y,y.z),p.push(P,1-_),M.push(m++)}v.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let _=v[M][T],I=v[M+1][T],R=v[M+1][T+1],P=v[M][T+1];(t>0||M!==0)&&(f.push(_,I,P),w+=3),(e>0||M!==r-1)&&(f.push(I,R,P),w+=3)}l.addGroup(d,w,0),d+=w}function S(y){let E=m,w=new qt,x=new O,T=0,M=y===!0?t:e,_=y===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,g*_,0),u.push(0,_,0),p.push(.5,.5),m++;let I=m;for(let R=0;R<=s;R++){let U=R/s*c+a,D=Math.cos(U),N=Math.sin(U);x.x=M*N,x.y=g*_,x.z=M*D,h.push(x.x,x.y,x.z),u.push(0,_,0),w.x=D*.5+.5,w.y=N*.5*_+.5,p.push(w.x,w.y),m++}for(let R=0;R<s;R++){let P=E+R,U=I+R;y===!0?f.push(U,U+1,P):f.push(U+1,U,P),T+=3}l.addGroup(d,T,y===!0?1:2),d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class i extends Bn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},th=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new O,y=new O,E=new O;for(let w=0;w<e.length;w+=3)p(e[w+0],S),p(e[w+1],y),p(e[w+2],E),c(S,y,E,b)}function c(b,S,y,E){let w=E+1,x=[];for(let T=0;T<=w;T++){x[T]=[];let M=b.clone().lerp(y,T/w),_=S.clone().lerp(y,T/w),I=w-T;for(let R=0;R<=I;R++)R===0&&T===w?x[T][R]=M:x[T][R]=M.clone().lerp(_,R/I)}for(let T=0;T<w;T++)for(let M=0;M<2*(w-T)-1;M++){let _=Math.floor(M/2);M%2===0?(u(x[T][_+1]),u(x[T+1][_]),u(x[T][_])):(u(x[T][_+1]),u(x[T+1][_+1]),u(x[T+1][_]))}}function l(b){let S=new O;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(b),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function f(){let b=new O;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let y=g(b)/2/Math.PI+.5,E=d(b)/Math.PI+.5;o.push(y,1-E)}m(),h()}function h(){for(let b=0;b<o.length;b+=6){let S=o[b+0],y=o[b+2],E=o[b+4],w=Math.max(S,y,E),x=Math.min(S,y,E);w>.9&&x<.1&&(S<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,S){let y=b*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function m(){let b=new O,S=new O,y=new O,E=new O,w=new qt,x=new qt,T=new qt;for(let M=0,_=0;M<r.length;M+=9,_+=6){b.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),w.set(o[_+0],o[_+1]),x.set(o[_+2],o[_+3]),T.set(o[_+4],o[_+5]),E.copy(b).add(S).add(y).divideScalar(3);let I=g(E);v(w,_+0,b,I),v(x,_+2,S,I),v(T,_+4,y,I)}}function v(b,S,y,E){E<0&&b.x===1&&(o[S]=b.x-1),y.x===0&&y.z===0&&(o[S]=E/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ba=class i extends th{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gr=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],f=[],h=t,u=(e-t)/s,p=new O,m=new qt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let d=r+g/n*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,f.push(m.x,m.y)}h+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let d=0;d<n;d++){let b=d+g,S=b,y=b+n+1,E=b+n+2,w=b+1;a.push(S,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vr=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new O,u=new O,p=[],m=[],v=[],g=[];for(let d=0;d<=n;d++){let b=[],S=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let w=E/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+S*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(w+y,1-S),b.push(l++)}f.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let S=f[d][b+1],y=f[d][b],E=f[d+1][b],w=f[d+1][b+1];(d!==0||o>0)&&p.push(S,y,w),(d!==n-1||c<Math.PI)&&p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var In=class extends ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xr=class extends ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eh=class extends yr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:r=t,a=2*e-n;break;case Cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Eu:o=t,c=2*n-e;break;case Cu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,d=-u*g+2*u*v-u*m,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,S=(-1-p)*g+(1.5+p)*v+.5*m,y=p*g-p*v;for(let E=0;E!==a;++E)r[E]=d*o[f+E]+b*o[l+E]+S*o[c+E]+y*o[h+E];return r}},nh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},ih=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(e,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case uc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,u=h-n,p=h+n;for(let m=0;m!==n;++m){let v=e[h+m];if(v!==e[u+m]||v!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Pl;var Ss=class extends $n{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ra;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends $n{};sh.prototype.ValueTypeName="color";var rh=class extends $n{};rh.prototype.ValueTypeName="number";var oh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},Sa=class extends $n{InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends $n{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ra;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends $n{};ah.prototype.ValueTypeName="vector";var Cf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ch=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null}}},ry=new ch,io=class{constructor(t){this.manager=t!==void 0?t:ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var lh=class extends io{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Cf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Qr("img");function c(){f(),Cf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){f(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var _r=class extends io{constructor(t){super(t)}load(t,e,n,s){let r=new Ge,o=new lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},so=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Mr=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wc=new oe,Rf=new O,If=new O,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rf),If.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(If),e.updateMatrixWorld(),Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pf=new oe,Zr=new O,Xc=new O,hh=class extends wa{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zr),Xc.copy(n.position),Xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xc),n.updateMatrixWorld(),s.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf)}},Ta=class extends so{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},uh=class extends wa{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ah="\\[\\]\\.:\\/",oy=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",ay="[^"+Ah.replace("\\.","")+"]",cy=/((?:WC+[\/:])*)/.source.replace("WC",Eh),ly=/(WCOD+)?/.source.replace("WCOD",ay),hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),fy=new RegExp("^"+cy+ly+hy+uy+"$"),dy=["material","materials","bones","map"],fh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oy,"")}static parseTrackName(t){let e=fy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=fh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var Lf=new oe,Aa=class{constructor(t,e,n=0,s=1/0){this.ray=new to(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lf),this}intersectObject(t,e=!0,n=[]){return dh(t,this,n,e),n.sort(Uf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dh(t[s],this,n,e);return n.sort(Uf),n}};function Uf(i,t){return i.distance-t.distance}function dh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)dh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);var K=window.ARCHIVE,vt=i=>document.querySelector(i),We=["01","02","03","04","06","07","08","09"],ed=["43","44","04","41","42","45"],Ne=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>';function jt(i){return String(i??"").replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t])}function Ch(i,t){return'<a href="'+jt(i)+'" target="_blank" rel="noopener noreferrer">'+jt(t)+"</a>"}var Pa=new Map,Rh=new Map;window.__reel=(i,t)=>{let e=atob(t),n=new Uint8Array(e.length);for(let s=0;s<n.length;s++)n[s]=e.charCodeAt(s);Rh.set(i,URL.createObjectURL(new Blob([n],{type:"video/mp4"})))};function oo(i){return Pa.has(i)||Pa.set(i,new Promise((t,e)=>{let n=document.createElement("script");n.onload=()=>{n.remove(),Rh.has(i)?t(Rh.get(i)):e(Error(i))},n.onerror=()=>{n.remove(),Pa.delete(i),e(Error(i))},n.src="film/"+i+".js",document.head.append(n)})),Pa.get(i)}function Ih(i){i.muted=i.defaultMuted=i.loop=i.playsInline=!0,i.volume=0;for(let t of["muted","playsinline","webkit-playsinline","disablepictureinpicture","disableremoteplayback"])i.setAttribute(t,"");return i.addEventListener("volumechange",()=>{i.muted||(i.muted=!0),i.volume&&(i.volume=0)}),i}function La(i,t,e){for(let n of i){if(n.visible=!!t,n.material.map=t||null,t){let s=n.geometry.getAttribute("uv"),[r,o,a,c]=e||[0,0,1,1],l=r,f=r+a,h=1-o,u=1-(o+c);s.setXY(0,l,h),s.setXY(1,f,h),s.setXY(2,f,u),s.setXY(3,l,u),s.needsUpdate=!0}n.material.needsUpdate=!0}}function py(i,t){let e=Ih(document.createElement("video"));e.className="decoder",e.dataset.film=i,e.setAttribute("aria-hidden","true"),e.tabIndex=-1,e.preload="auto",document.body.append(e);let n,s=!1,r=0,o=!1,a=!0,c=()=>{!a||!e.src||!e.paused||o||document.hidden||t.pause||(r=performance.now(),o=!0,e.play().catch(()=>{}).finally(()=>{o=!1}))};return oo(i).then(l=>{e.src=l,e.load(),c()}).catch(()=>{s=!0}),e.onloadeddata=()=>{t.dirty=!0},e.onerror=()=>{s=!0},{video:e,get failed(){return s},get texture(){return n||(n=new ya(e),n.colorSpace=Ae,n.minFilter=n.magFilter=yn,n.generateMipmaps=!1),n},sync(l,f=!1){a=l,!l||document.hidden||t.pause?e.paused||e.pause():(f||performance.now()-r>1e3)&&c()},dispose(){a=!1,e.pause(),n?.dispose(),e.removeAttribute("src"),e.load(),e.remove()}}}function nd(i){let t=new Map,e=new Map,n=null,s=new Set;function r(h,u=!1){if(i.noMedia||!K.localFilm)return;i.capture||(h=new Set([...h].filter(m=>K.chapters[m].section===i.awake))),s=h;let p=new Set;for(let m of h){let v=m;p.add(v),t.has(v)||t.set(v,py(v,i));let g=t.get(v);e.get(m)?.feed!==g&&e.set(m,{feed:g,id:v,crop:K.gigs[m]?[5/42,0,16/21,1]:null})}for(let[m]of e)h.has(m)||e.delete(m);for(let[m,v]of t)p.has(m)?(v.since=null,v.sync(!0,u)):(v.since??(v.since=performance.now()),v.sync(!1),performance.now()-v.since>4500&&(v.dispose(),t.delete(m)))}function o(h){let u=new Set;for(let p of[...Object.keys(K.gigs),"916"])h(p)&&u.add(p);n&&performance.now()<n.until&&u.add(n.id),r(u)}function a(h){!K.gigs[h]&&h!=="916"||(n={id:h,until:performance.now()+710},r(new Set([...s,h]),!0))}function c(){r(s,!0)}for(let h of["pointerup","keydown"])window.addEventListener(h,c,{passive:!0});function l(h,u){let p=e.get(h.k),m=p?.feed.video;if(h.linked&&(!m||h.linked!==p.feed||!h.motion||u)&&(h.motion?.setVideo?.(null),h.linked=null),!m){h.windows?.hide();return}m.readyState<2||(u||!h.motion?.setVideo?typeof u=="function"&&u(m,p.crop?[m.videoWidth*5/42,0,m.videoWidth*16/21,m.videoHeight]:null):h.linked||(h.windows?.hide(),h.motion.setVideo(p.feed.texture,p.crop),h.linked=p.feed))}return{select:o,apply:l,sync:c,info:()=>[...e].map(([h,{feed:u}])=>[h,u.video.currentTime,u.video.paused,u.failed]),forceFilm:a,decoders:t}}var Da=!1,Ua=!1;function sd(i){!Da||!i||(i!=="01"?Ua=!0:Ua&&(Da=Ua=!1))}var rd=null,Mn,pe,Ar=!1,Tr=!1,ao=!1,Ei=!1,Ph=!1,Lh=!1,id="",Uh=0,Dh=()=>Ei&&!Tr?rd:null,Nh=(i,t)=>window.dispatchEvent(new CustomEvent(i,{detail:t}));function wr(i){i!==Lh&&(Lh=i,Nh("cakevoice",i))}function co(){return Ei&&!Tr&&!Ph&&!document.hidden&&vt("#guide").hidden&&vt("#drawer").hidden}function lo(){Uh++,pe&&(pe.muted=!0,pe.pause()),wr(!1)}function ho(){if(!Ar||!co()){lo();return}let i=++Uh;ao?(wr(!0),pe.muted=!1):(pe.muted=!0,wr(!1)),pe.paused&&pe.play().then(()=>{co()||lo()}).catch(()=>{i!==Uh||!co()||(pe.muted=!0,wr(!1),pe.play().catch(()=>{}))})}function my(){Mn=document.createElement("div"),Mn.id="cakeLight",Mn.innerHTML='<div class="projector"></div><div class="blessing"><video loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="auto" muted></video></div><button type="button" aria-label="关闭生日祝福视频" id="cakeClose"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button>';let i=Mn.querySelector("#cakeClose");i.onpointerdown=e=>e.stopPropagation(),i.onclick=e=>{e.stopPropagation(),Da=!0,Ua=!1,ts()},vt("#table").append(Mn),pe=Mn.querySelector("video"),pe.defaultMuted=pe.muted=pe.playsInline=pe.loop=!0,pe.onloadeddata=()=>{Ei&&Mn.classList.add("ready")},pe.onplaying=()=>{if(!co()){lo();return}Mn.classList.add("ready"),wr(ao&&!pe.muted)},pe.onpause=()=>{pe.paused&&wr(!1)},pe.onended=()=>{co()&&(pe.currentTime=0,ho())};let t=()=>{Tr=!0,ts()};pe.onerror=t,oo("birthday").then(e=>{pe.src=e,Ar=!0,pe.load(),ho()}).catch(t)}window.addEventListener("citysound",i=>{let t=!!i.detail;t!==ao&&(ao=t,ao&&Ei&&Ar&&pe.readyState>=1&&pe.currentTime>2&&(pe.currentTime=0),ho())});document.addEventListener("visibilitychange",ho);window.addEventListener("pagehide",lo);function ts(){Ei&&(Ei=!1,Mn.classList.remove("ready"),Mn.hidden=!0,lo(),Ar&&pe.readyState>=1&&(pe.currentTime=0),Nh("cakewindow",!1))}function Na(i,t,e,n,s,r=1){if(Da)return;let o=innerHeight,a=vt("#sides"),c=(a.hidden?vt("header"):a).getBoundingClientRect().bottom+10,l=Math.min(innerWidth*.67,412,o*.342),f=n.walking?l:Math.min(e/r,l),h=t-c-3,u=Math.min(e,l,h/.593,i*2-12,(innerWidth-i)*2-12);if(!K.birthday||!vt("#guide").hidden||!vt("#drawer").hidden||n.capture||n.noMedia||n.reading||Tr||!Number.isFinite(u)||i<u*.5||i>innerWidth-u*.5||t>o*.75||u<f*.6||u<36){ts();return}Mn||my();let p=!Ei,m=p||Ph!==n.pause;Ei=!0,Ph=n.pause,m&&(Mn.hidden=!1,Ar&&pe.readyState>=2&&Mn.classList.add("ready"),p&&Nh("cakewindow",!0),ho());let v=(.25+Math.sin(s*1.32))*.007,g=Math.max(c,t-u*(.718+v));rd=[i,g+u*.31,u*.5+9,u*.38+7];let d="width:"+u.toFixed(1)+"px;transform:translate3d("+(i-u*.5).toFixed(1)+"px,"+g.toFixed(1)+"px,0)";d!==id&&(Mn.style.cssText=d,id=d)}function od(){return{visible:Ei&&!Tr,loaded:Ar,voice:Lh,loop:!!pe?.loop,at:pe?.currentTime||0,paused:pe?.paused??!0,failed:Tr}}var Fh=null,uo=-1,Ts,ad,cd;function Fa(i,t){if(!Ts){if(Ts=document.getElementById("mapProgress"),!Ts)return;ad=document.getElementById("guide"),cd=document.getElementById("drawer")}if(!t||!ad.hidden||!cd.hidden){Fh=null,uo>=0&&(Ts.firstElementChild.style.transform="scaleX(1)",Ts.classList.remove("loading"),uo=-1);return}let e=performance.now();if(Fh??(Fh=e),e-Fh<2e3)return;let n=1-t/i;uo!==n&&(uo<0&&Ts.classList.add("loading"),Ts.firstElementChild.style.transform="scaleX("+n+")",uo=n)}var gy={"01":["生日广场","两次生日之间","#699acc","#ffe3bd","#ffefd9","#e5bd91","#fff196","#c66136","#fff0d0",1.99,2.18],"02":["校园与志愿","南科大的早晨","#63a9d4","#fdf3c4","#e9f6c9","#9cb785","#ffe9bd","#217355","#f9e6ae",2.02,2.09],"03":["一起去旅行","从山顶到海边","#288fc8","#c7f3ef","#c6e8e8","#d7bf91","#fff4d5","#23767f","#b7fff4",2.05,2.14],"04":["六座现场","灯亮了，开场了","#090927","#643776","#38294e","#262344","#ffd2f1","#de93ed","#bc93ff",1.54,1.96],"06":["打球与滑雪","球场边的雪道","#4d91cc","#d6f9ff","#c4e1e9","#58a093","#e1f7ff","#096553","#b3f3ed",2.06,2.24],"07":["精神年历","这一年，过得怎么样","#7d72ae","#e9d7e3","#d4cbdf","#a99fb7","#ffe0ec","#796884","#f2dfef",1.93,1.96],"08":["和舍友","回去还有下半场","#736990","#ffbb86","#f1b381","#c7835a","#ffd2aa","#a7472c","#ffe5a2",1.96,2.31],"09":["我用 AI 做了什么","从中转站到这条朋友圈","#539bc8","#e1fafa","#d9edf1","#b5c7d2","#fff2cd","#087675","#36d6c5",2.02,2.16]},zn=Object.fromEntries(We.map(i=>{let[t,e,n,s,r,o,a,c,l,f,h]=gy[i],[u,p]=K.centers[i];return[i,{id:i,name:t,subtitle:e,x:u,y:p,sky:n,rim:s,mist:r,ground:o,sun:a,accent:c,light:l,fill:f,power:h,dark:i==="04"}]})),Fe=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),vy=i=>(i=Fe(i),i*i*(3-2*i)),xy=(i,t,e)=>{let n=zn[e],s=Math.hypot(i-n.x,t-n.y)-100;for(let r of K.groups[e]){let[o,a,c]=K.layout[r];s=Math.min(s,Math.hypot(o-i,a-t)-c*.283)}return s};function As(i,t){let e=1/0,n=1/0,s="01",r="01";for(let o of We){let a=xy(i,t,o);a<e?(n=e,r=s,s=o,e=a):a<n&&(r=o,n=a)}return{id:s,second:r,blend:.5*vy(1-(n-e)/240)}}var Qt=.117,kn=i=>(i-2040)*Qt,Vn=i=>(i-1520)*Qt;var Ci=new Set(["46","47","48","49"]),yy={"01":.727,"02":.703,21:.93,22:1.037,24:.784,25:1.037,27:1.027,"03":1.037,32:1.037,33:1.037,34:1.037,31:1.037,38:1.037,39:1.38,37:1.037,35:1.037,36:1.037,"04":.876,43:.953,45:.85,47:.62,41:1.035,44:.897,48:.72,42:.855,49:.589,46:.832,"08":1.023,82:1.027,83:1.037,84:1.037,85:.956,810:1.037,"06":.803,80:.953,"07":.873,81:1.037,75:1.037,"09":1.037,914:1.037,93:1.037,95:.947,915:.947,910:1.037,97:1.037,918:1.037,98:1.037,99:1.037,90:1.037,902:1.037,906:1.037,904:1.037,911:1.037,91:1.037,907:1.037,916:1.037},Oh=i=>yy[i]??.98,Xe=Object.entries(K.layout).map(([i,[t,e,n]])=>{let[s,r,o,a,c,l]=K.walk.bounds[i],f=K.chapters[i],h=f.motion,u=n*Qt/h.scale*Oh(i),p=kn(t),m=Vn(e),v=.5*u*(a-s),g=.5*u*(c-r),d=["01","07","04","41","42","43","44","45"].includes(i);return{k:i,c:f,x:p,z:m,s:u,rx:v,rz:g,ox:u*(s+a)/2,oz:u*(r+c)/2,h:u*(l-o),base:u*o,circle:d,statue:Ci.has(i),r:Math.max(v,g),district:f.section}}),Ri=Object.fromEntries(Xe.map(i=>[i.k,i]));function Bh(i,t,e){let n=Math.abs(i-e.x),s=Math.abs(t-e.z);return e.circle?(Math.hypot(n/e.rx,s/e.rz)-1)*Math.min(e.rx,e.rz):Math.hypot(Math.max(0,n-e.rx),Math.max(0,s-e.rz))+Math.min(0,Math.max(n-e.rx,s-e.rz))}function Es(i,t,e){return e.set(zn[i.id][t]).lerp(new Tt(zn[i.second][t]),i.blend)}var Ln=1;function Oa(i,t){let e=K.land;if(!e)return 0;let n=(i/Qt+2040-e.X)/(e.step*Ln),s=(t/Qt+1520-e.Y)/(e.step*Ln),r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o;if(r<0||o<0||(r+1)*Ln>=e.width||(o+1)*Ln>=e.height)return 0;let l=(r+e.width*o)*Ln,f=l+e.width*Ln,h=e.data;return Qt*(a+c<=1?h[l]*(1-a-c)+h[l+Ln]*a+h[f]*c:h[f+Ln]*(a+c-1)+h[f]*(1-a)+h[l+Ln]*(1-c))}function Ii(i,t){let e=K.land,n=Oa(i,t);if(!e?.decks?.length)return n;let s=i/Qt+2040,r=t/Qt+1520;for(let o=0;o<e.decks.length;o++){let[a,c,l,f,h,u]=e.decks[o],p=s-a,m=r-c;if(p*p+m*m>(f+u)*(f+u))continue;let v=Math.cos(-h),g=Math.sin(-h),d=p*v-m*g,b=p*g+m*v;if(Math.abs(d)<=u*.62&&Math.abs(b)<=f*.58){let S=(l+1.2)*Qt;S>n&&(n=S)}}return n}var Ba=new Map,ld=null,hd=0;function za(i,t){if(t.capture)return;let e=t.awake;e&&e===ld&&Ba.set(e,(Ba.get(e)||0)+Math.max(0,i-hd)),ld=e,hd=i}function ka(i,t,e,n){let s=K.chapters[i.k].section;!(e.capture||s===e.awake)&&i.pose===i.motion||(i.pose=i.motion,i.motion.tick(e.capture?t:Ba.get(s)||0,n))}var zh=i=>Ba.get(i)||0;var Rt=(i=0,t=0,e=0)=>new O(i,t,e),nn=i=>Array.isArray(i)?Rt(...i):i,bn=(i,t=0,e=0,n=0)=>nn(i).clone().add(Rt(t,e,n)),li=(i,t,e)=>nn(i).clone().lerp(nn(t),e),hi=Rt(0,0,1),_y=Rt(0,1,0),vn=(i,t,e)=>new en().setFromEuler(new gn(i,t,e)),My=new en,by=new Tt(16777215);var Be=class{constructor(t,e=380){this.parent=t,this.capacity=e,this.meshes={},this.mx=new oe,this.color=new Tt,this.q=new en}create(t,e){let n=e?new Ie:new In({roughness:.64}),s;t==="sphere"?s=new vr(1,12,9):t==="box"?s=new Jn:t==="wire"?s=new Bn(1,1,1,5):s=new Bn(1,1,1,10);let r=new Ai(s,n,this.capacity);return r.frustumCulled=!1,r.count=0,r.instanceMatrix.setUsage(Xf),this.parent.add(r),r}push(t,e,n,s,r,o=!1){let a=t+(o?"light":""),c=this.meshes[a]??(this.meshes[a]=this.create(t,o)),l=c.count++;if(l>=this.capacity)throw Error("Too many "+t);this.mx.compose(nn(e),s||My,typeof n=="number"?Rt(n,n,n):nn(n)),c.setMatrixAt(l,this.mx),c.setColorAt(l,r?this.color.set(r):by)}box(t,e,n,s,r=!1){this.push("box",t,e,s,n,r)}ball(t,e,n,s,r=!1){this.push("sphere",t,e,s,n,r)}rod(t,e,n,s,r=!1,o=!1){t=nn(t),e=nn(e);let a=e.clone().sub(t),c=a.length();c<1e-5||this.push(o?"wire":"rod",li(t,e,.5),Rt(n,c,n),this.q.setFromUnitVectors(_y,a.multiplyScalar(1/c)),s,r)}clear(){for(let t of Object.values(this.meshes))t.count=0}commit(){for(let t of Object.values(this.meshes))t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}};function Sn(i,t,e,n=.52,s=!0){let r=document.createElement("canvas");r.width=r.height=96;let o=r.getContext("2d"),a=o.createRadialGradient(48,48,0,48,48,48);for(let[f,h]of[[0,1],[.17,.82],[.46,.37],[.82,.06],[1,0]])a.addColorStop(f,"rgba(255,255,255,"+h+")");o.fillStyle=a,o.fillRect(0,0,96,96);let c=new ci(r),l=new mr(new bs({map:c,color:t,transparent:!0,opacity:n,depthWrite:!1,blending:s?$i:Mi}));return l.scale.set(e,e,1),i.add(l),l}function wn(i,t,e,n,s,r=!0){let o=new ee(new _n(e,n),new qe({uniforms:{color:{value:new Tt(t)},alpha:{value:s}},depthWrite:!1,transparent:!0,side:de,blending:r?$i:Mi,vertexShader:"varying vec2 vUV; void main(){vUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 vUV; uniform vec3 color; uniform float alpha;void main(){float u=1.-smoothstep(.05,.49,length(vUV-.5));gl_FragColor=vec4(color,u*alpha);
#include <colorspace_fragment>
}`}));return i.add(o),o}function Er(i,t,e){let n=new Me;n.setAttribute("position",new le(t.flatMap(r=>nn(r).toArray()),3)),n.setAttribute("uv",new le([0,1,1,1,1,0,0,0],2)),n.setIndex([0,3,2,0,2,1]);let s=new ee(n,e);return i.add(s),s}var ud;function Va(){return K.privateArt?ud??(ud=new Promise((i,t)=>{let e=document.createElement("script");window.__covers=i,e.src="map/covers.js",e.onload=()=>e.remove(),e.onerror=()=>{e.remove(),ud=null,t(Error("album art"))},document.head.append(e)})):Promise.resolve([])}var fd;function Sy(){return fd??(fd=new Promise((i,t)=>{let e=document.createElement("script");window.__wheel=i,e.src="map/wheel.js",e.onload=()=>e.remove(),e.onerror=()=>{fd=null,e.remove(),t(Error("wheel"))},document.head.append(e)}))}function wy(i,t){let e=new Oe;return e.position.set(...t),i.add(e),Sy().then(n=>{let s=h=>Uint8Array.from(atob(h),u=>u.charCodeAt(0)).buffer,r=new Int16Array(s(n.vertices)),o=new Uint8Array(s(n.colors)),a=new Float32Array(o.length),c=new Tt;for(let h=0;h<o.length;h+=3)c.setRGB(o[h]/255,o[h+1]/255,o[h+2]/255,Ae).toArray(a,h);let l=new Me;l.setAttribute("position",new Re(Float32Array.from(r,h=>h/2998),3)),l.setAttribute("color",new Re(a,3)),l.setIndex(new Re(new(n.n<65536?Uint16Array:Uint32Array)(s(n.index)),1)),l.computeVertexNormals();let f=new ee(l,new In({vertexColors:!0,roughness:.47,side:de}));f.name="five-colours-wheel",f.castShadow=!0,e.add(f),window.dispatchEvent(new Event("finish-model"))}).catch(n=>console.warn(n.message)),n=>e.rotation.y=n*Math.PI/18}function Ty(i,t,e,n,s,r){let o=document.createElement("canvas");o.width=512,o.height=128;let a=new ci(o);a.colorSpace=Ae,a.anisotropy=2;let c=new ee(new _n(t,e),new Ie({map:a}));return c.rotation.x=Math.PI/2,c.position.set(n,s,r),i.add(c),[a,o.getContext("2d")]}function Ay(i){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",e.font="italic 900 72px Arial",e.lineJoin="round",e.lineWidth=9,e.strokeStyle="#3a4a6e",e.fillStyle="#e7f6ff",e.strokeText("Z",45,53),e.fillText("Z",45,53);let n=new ci(t);n.colorSpace=Ae;let s=Array.from({length:3},()=>{let r=new mr(new bs({map:n,transparent:!0,depthWrite:!1}));return i.add(r),r});return(r,o)=>{for(let[a,c]of s.entries()){if(c.visible=o,!o)continue;let l=(r*.304+a/3)%1;c.position.set(-.79+.28*l+.036*Math.sin(r*2.7+a),-1.26+.18*l,2.44+l*.84);let f=.16+.135*l;c.scale.set(f,f,1),c.material.rotation=.09*Math.sin(7*l),c.material.opacity=.9*Math.min(1,Math.sin(Math.PI*l)*1.52)}}}function Ey(i,[t,e,n]){let s=Ay(i),[r,o]=Ty(i,2.114,.51,t,e,n),a=Sn(i,"#ffe8a8",.481,.27);a.position.set(-1.23,2.531,n-.18);let c=-1;return(l,f)=>{s(l,!!f?.active);let h=Math.floor(l/4.6)%2;a.material.opacity=.07+.14*(1+Math.sin(l*2.13)),h!==c&&(c=h,o.fillStyle="#182a51",o.fillRect(0,0,512,128),o.fillStyle=h?"#ffdea6":"#e8edff",o.font="bold 92px Consolas, monospace",o.textAlign="center",o.textBaseline="middle",o.fillText(h?"12:48 PM":"03:42 AM",256,66,498),r.needsUpdate=!0)}}function Cy(i,t){let e=new Be(i,20);return n=>{e.clear(),t.forEach(([s,r,o,a],c)=>{let l=a*(.775+.146*Math.sin(c*1.32-n*3.44)+.079*Math.cos(c*3.2+n*2.27));e.box(Rt(s,r,o+l/2),[.237,.059,l],c%2?"#ff3264":"#40f3ec",null,!0)}),e.commit()}}function Ry(i,t){let e=["#991045","#3e8f70","#1d5477","#4d955f","#144388","#ac4445","#cc630d","#2b2a38","#7d2124"],n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=s.createRadialGradient(256,256,24,256,256,256);r.addColorStop(0,"#23293a"),r.addColorStop(.18,e[t%9]),r.addColorStop(1,"#141926"),s.fillStyle=r,s.fillRect(0,0,512,512),s.strokeStyle="rgba(255,222,158,0.68)",s.lineWidth=6,s.beginPath(),s.arc(256,256,228,0,Math.PI*2),s.stroke(),s.strokeStyle="rgba(255,222,158,0.32)",s.lineWidth=2,s.beginPath(),s.arc(256,256,198,0,Math.PI*2),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff4dd",s.font='bold 42px "Microsoft YaHei",sans-serif',s.fillText(i?.album||"ALBUM 0"+(t+1),256,158,360),s.fillStyle="#ffd58a",s.font='600 28px "Microsoft YaHei",sans-serif',s.fillText(i?.artist||"33 RPM",256,360,340);let o=new ci(n);return o.colorSpace=Ae,o.anisotropy=3,o}function Iy(i,t){let e=new Oe;e.position.set(...t.platter),i.add(e);let n=t.platterR||1.62,r=(Array.isArray(K.albumArt)&&K.albumArt.length?K.albumArt:Array.from({length:9},(m,v)=>({album:"ALBUM 0"+(v+1),artist:""}))).map((m,v)=>Ry(m,v));K.privateArt&&Va().then(m=>m.forEach((v,g)=>{if(g>=r.length)return;let d=new _r().load(v,()=>{r[g]=d,u===g&&(o.map=d,o.needsUpdate=!0),p===g&&(a.map=d,a.needsUpdate=!0),window.dispatchEvent(new Event("finish-model"))});d.colorSpace=Ae,d.anisotropy=3})).catch(()=>{});let o=new Ie({map:r[0],side:de}),a=new Ie({map:r[0],transparent:!0,opacity:0,side:de,depthWrite:!1}),c=new ee(new no(n,64),o);c.position.z=.012,e.add(c);let l=new ee(new no(n,64),a);l.position.z=.018,e.add(l);let f=new ee(new gr(.1,.17,32),new Ie({color:"#f2d49b",side:de}));f.position.z=.024,e.add(f);let h=new ee(new gr(n-.03,n+.02,64),new Ie({color:"#ffcf9b",side:de}));h.position.z=.022,e.add(h);for(let m=0;m<6;m++){let v=n+.14+m*.13,g=new ee(new gr(v,v+.019,18,1,m*.22,.55),new Ie({color:"#85c6de",transparent:!0,opacity:.55,depthWrite:!1}));g.position.z=-.01,e.add(g)}let u=0,p=0;return m=>{e.rotation.z=-m*Math.PI*.92;let v=r.length||1,g=5,d=Math.floor(m/g)%v,b=m%g;d!==p&&(u=p,p=d,o.map=r[u],o.needsUpdate=!0,a.map=r[p],a.needsUpdate=!0);let S=.45;u!==p&&b<S?a.opacity=b/S:(u!==p&&(u=p,o.map=r[u],o.needsUpdate=!0),a.opacity=0)}}function dd(i,t,e){let n=t.wheel?wy(i,t.wheel):t.platter?Iy(i,t):t.bodyClock?Ey(i,t.bodyClock):t.scrollBars?Cy(i,t.scrollBars):null;return n?{tick(s,r){e.tick(s,r),n(s,r)}}:e}function pd(i,t,e){let n=Er(i,t.aperture,new Ie({side:de,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));return n.visible=!1,{tick:e.tick,setVideo(s,r){La([n],s,r)}}}function md(i,t){let e=new Oe;i.add(e);let n=new Be(e,34);n.box([0,0,.253],[1.064,.959,.511],"#6592ab"),n.box([0,0,.558],[1.119,1.039,.145],"#a3c7c9");for(let s=0;s<9;s++)n.box([.309*Math.cos(3.1*s),.287*Math.sin(2.73*s),.695+s%3*.075],[.257,.284,.258],["#60cbeb","#ffa931","#82f8dc"][s%3],null,!0);for(let s of[-1,1])for(let r of[-1,1])n.ball([s*.487,r*.331,.026],[.117,.195,.194],"#162b3c");return n.commit(),{tick(s,r){t.tick(s,r),e.position.set(-4.976,-.971-1.497*Math.sin(s*1.27),1.406+Math.sin(17*s)*.018),e.rotation.x=.017*Math.sin(s*14)}}}function gd(i,t){let e=t.ride.map(h=>h.map(u=>Rt(...u))),n=e.length,s=[0];for(let h=0;h<n;h++){let u=e[h][0],p=e[(h+1)%n][0],v=e[h][1].z>.015?1.87:Math.min(7.96,Math.sqrt(4.951+13.04*(5.902-u.z)));s.push(s[h]+u.distanceTo(p)/v)}let r=s[n],o=[];for(let h=0;h<2;h++){let u=new Oe;i.add(u);let p=new Be(u,36),m=h?"#ffbd26":"#e7411f",v=h?"#e96c54":"#32a7c2";p.box([0,0,.182],[.808,1.426,.229],m),p.box([0,-.49,.515],[.71,.171,.743],"#243c46");for(let g of[-1,1]){p.box([g*.371,0,.339],[.076,1.337,.273],m),p.box([g*.12,.144,.419],[.16,.625,.152],"#213952"),p.rod([.217*g,-.086,.912],[.21*g,.163,.736],.071,v),p.rod([.21*g,.163,.736],[.168*g,.406,.748],.061,"#fcbe8d");for(let d of[-1,1])p.ball([g*.279,d*.456,.07],[.078,.105,.102],"#222e38")}p.rod([-.344,.412,.722],[.344,.412,.722],.041,"#332b31"),p.ball([0,-.092,.753],[.261,.183,.344],v),p.ball([0,-.04,1.198],[.206,.184,.216],"#f6be8d"),p.ball([0,-.06,1.306],[.228,.205,.168],"#49383b"),p.ball([0,-.056,1.406],[.245,.242,.138],h?"#68e8ec":"#ffc242");for(let g of[-1,1])p.ball([g*.082,.132,1.202],.025,"#352622");p.commit(),o.push(u)}let a=Rt(),c=Rt(),l=Rt(),f=new oe;return{tick(h){for(let u=0;u<2;u++){let p=(h+r*(.287+u*.5))%r,m=0,v=n;for(;v-m>1;){let y=m+v>>1;s[y]<=p?m=y:v=y}let g=(p-s[m])/(s[m+1]-s[m]),d=e[m],b=e[(m+1)%n],S=o[u];a.lerpVectors(d[1],b[1],g).normalize(),c.lerpVectors(d[2],b[2],g).normalize(),l.crossVectors(c,a).normalize(),c.crossVectors(a,l),S.position.lerpVectors(d[0],b[0],g).addScaledVector(l,.06),S.quaternion.setFromRotationMatrix(f.makeBasis(c,a,l))}}}}var Py=[[1,-4.91,1.29,2.77,1.29,"clear"],[3,4.65,-1.36,2.68,.79,"drop"],[0,-1.04,-1.68,.91,.85,"lift"],[2,2.38,.96,1.69,.58,"drive"],[0,-2.74,-1.31,1.36,1.29,"clear"],[3,4.53,-.57,2.89,.47,"smash"],[0,-2.04,-.41,.78,.89,"net"],[2,.95,1.36,.91,1.49,"lift"],[1,-4.29,.88,2.76,.49,"smash"],[3,3.11,-1.14,1.11,.85,"lift"],[0,-1.61,-1.31,1.73,.61,"drive"],[2,1.69,.88,1.27,1.42,"clear"]],Kn=[],jn=Py.reduce((i,[t,e,n,s,r,o])=>(Kn.push({time:i,player:t,x:e,y:n,z:s,duration:r,type:o}),i+r),0),kh=9.81,ui=1.32,fo=Math.exp,Un=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),sn=i=>(i=Un(i),i*i*(3-2*i)),Ve=(i,t)=>(i%t+t)%t,Ly=(i,t)=>Ve(i-t+jn*.5,jn)-jn*.5;function Vh(i,t){let e=Kn[i],n=Kn[(i+1)%Kn.length],s=e.duration,r=(1-fo(-ui*t))/(1-fo(-ui*s)),o=ui*fo(-ui*t)/(1-fo(-ui*s)),a=n.x-e.x,c=n.y-e.y,l=n.z-e.z+kh*s/ui;return{x:e.x+a*r,y:e.y+c*r,z:e.z+l*r-kh*t/ui,vx:a*o,vy:c*o,vz:l*o-kh/ui,i}}function Hh(i){let t=Ve(i,jn),e=Kn.length-1;for(;e>0&&Kn[e].time>t;)e--;return Vh(e,t-Kn[e].time)}function xd(){return Kn.map((i,t)=>{let e=Kn[(t+1)%Kn.length],n=i.duration,s=-i.x/(e.x-i.x),r=-Math.log(1-s*(1-fo(-ui*n)))/ui,o=Vh(t,r),a=Vh(t,n);return{i:t,time:i.time,p:i.player,net:o.z,clearance:o.z-(1.524+.026*(o.y/3.05)**2),error:Math.hypot(e.x-a.x,e.y-a.y,e.z-a.z),type:i.type}})}var vd=[[-2.67,-1.08],[-4.38,1.19],[2.34,1.23],[4.33,-1.14]];function Gh(i,t){let e=null,n=9,s=0,r=0;for(let b of Kn){let S=Ly(t,b.time);if(b.player===i){let y=S<0?sn((S+.721)/.566):sn((.696-S)/.585);y>s&&(s=y,n=S,e=b)}b.player<2!=i<2&&(r=Math.max(r,Math.exp(-((S+.026)**2)/.021)))}let o=i<2?1:-1,a=e&&e.z>2.15,c=e?Un((1.52-e.z)*1.7):0,l=a?.245:.997+.095*c,f=Hh(t-.134),h=f.y*.16,u=vd[i][0]-.115*o*Math.cos(4*Math.PI*t/jn+i),p=vd[i][1]+h;e&&(u+=(e.x-l*o-u)*s,p+=(e.y+.273*o-p)*s);let m=e?.type==="smash"?1:.69,v=sn((n+.449)/.272)*sn((.505-n)/.315),g=a?.2*m*Math.max(0,1-((n+.043)/.226)**2):0,d=s*(a?0:c*.255)+.079*r+s*.081*(1-v);return{x:u,y:p,s:o,dt:n,hit:e,high:a,low:c,strength:s,crouch:d,jump:g,split:r,hitEase:v}}function yd(i,t,e){let n=jn/27,s=t/n+.5*(e>0),r=s-Math.floor(s),o=t-r*n,a=m=>{let v=Gh(i,m),g=v.strength*v.low;return[v.x+e*v.s*(-.215-g*.267),v.y+v.s*e*(.294+.091*g)]},c=a(o+.117),l=a(o+n+.117),f=sn((r-.41)/.59),h=l[0]-c[0],u=l[1]-c[1],p=Un(1.94*Math.hypot(h,u));return[c[0]+h*f,c[1]+u*f,.114*p*Math.sin(Math.PI*f)]}var{sin:es,cos:Cs,PI:Rs,abs:Wh,sqrt:Yh}=Math,Pi=.613,_d=[["#182946","#162643","#ce2a22","#f0af8a"],["#e13228","#25304b","#f2462b","#d89370"],["#5edcbd","#243234","#fafaf8","#eeb58d"],["#ef9cae","#f5eadb","#2d4080","#efb899"]],Xh="#231c23",Cr="#fffcf0",Uy="#131625";function qh(i,t,e,n,s){let r=nn(t).clone().sub(i),o=Math.max(1e-4,r.length());r.multiplyScalar(1/o);let a=Un((o*o+e*e-n*n)/(2*o),0,e),c=Yh(Math.max(0,e*e-a*a)),l=nn(s).clone();return l.addScaledVector(r,-l.dot(r)).normalize(),i.clone().addScaledVector(l,c).addScaledVector(r,a)}function Md(i){let t=new Be(i,515),e=new Be(i,250),n=_d.map(()=>[wn(i,"#0d4355",1.96,1.28,.39,!1),wn(i,"#002518",.819,.39,.37,!1),wn(i,"#002518",.819,.39,.37,!1)]),s=wn(i,"#123e3c",.51,.35,.3,!1),r=Sn(i,"#fcfff6",.43,.19),o=h=>Pi+1.524+.026*(h/3.05)**2;for(let h=0;h<=86;h++){let u=(h/86-.5)*6.1;e.rod([0,u,o(u)],[0,u,o(u)-.761],.005,"#29434a",!1,!0)}for(let h=0;h<=11;++h)for(let u=-4;u<4;u++){let p=u*3.05/4,m=(u+1)*3.05/4;e.rod([0,p,o(p)-.069*h],[0,m,o(m)-.069*h],h?.006:.032,h?"#243233":Cr,!1,!0)}e.commit();let a={report:xd(),hands:[],duration:jn};function c(h,u,p,m){let v=u.clone().sub(h).normalize(),g=Rt(.91*m,.05,-.38).cross(v).normalize(),d=(b,S)=>u.clone().addScaledVector(g,b).addScaledVector(v,S);t.rod(h,d(0,-.154),.014,Uy),t.rod(bn(h).addScaledVector(v,-.065),h.clone().addScaledVector(v,.127),.031,p);for(let b=0;b<20;++b){let S=b*2*Rs/20,y=(b+1)*2*Rs/20;t.rod(d(.146*Cs(S),.18*es(S)),d(.146*Cs(y),.18*es(y)),.014,p,!1,!0)}for(let b=-3;b<=3;++b){let S=b*.26,y=Yh(1-S*S);t.rod(d(.145*S,-.18*y),d(.145*S,.18*y),.004,Cr,!1,!0),t.rod(d(-.145*y,.18*S),d(.145*y,.18*S),.004,Cr,!1,!0)}}function l(h,u,p){let[m,v,g,d]=_d[h],b=Gh(h,u),{s:S,dt:y,hit:E,high:w,low:x,strength:T,crouch:M,jump:_,split:I,hitEase:R}=b,P=E?Un((y+.292)/.292):0,U=E?sn(y/.355)*R:0,D=E?sn((y+.37)/.14)*sn((-y+.01)/.23):0,N=w?0:1,Z=es(2*Rs*27*u/jn+h),H=[-1,1].map($=>{let[tt,j,_t]=yd(h,u,$),ht=I*.056;return Rt(tt+S*.09*_,j,Pi+.104+_t+_+ht)}),et=1.014-M+_-.022*Wh(Z);for(let $ of H){let tt=($.x-b.x)**2+Math.max(0,Wh($.y-b.y)-.123)**2;et=Math.min(et,$.z-Pi+Yh(Math.max(.36,.989-tt)))}let W=Rt(b.x,b.y,Pi+et),J=(1-T)*.125+T*(w?-.042:.143+.114*x),rt=bn(W,S*(J+.088*U-.105*D),S*(.028+.071*U),.602-x*.087*T),St=bn(rt,.066*S,.016*S,.269),X=Rt(p.x-St.x,p.y-St.y,Pi+p.z-St.z).normalize();X.x=.55*S+.45*X.x,X.normalize();let ot=S*(h===3?-.04:.014),ft=Math.atan2(S*.34*X.y,1)+(h>=2?Rs:0)+.38*D-.25*U,ut=vn(ot,J*S*1.34,ft),Lt=Rt(-es(ft),Cs(ft),0),Ot=Rt(Cs(ft),es(ft),0),It=($,tt,j,_t)=>bn($,0,0,_t).addScaledVector(Ot,tt).addScaledVector(Lt,j),ue=n[h];ue[0].position.set(W.x+.148,W.y-.131,Pi+.002);for(let $=0;$<2;$++){let tt=2*$-1,j=H[$];ue[1+$].position.set(j.x+.049*S,j.y,.619),ue[1+$].material.uniforms.alpha.value=.49-Un((j.z-.706)*1.39,0,.35);let _t=It(W,0,.132*tt,0),ht=qh(_t,j,.516,.494,Rt(.91*S,tt*.49*S,0)),xt=li(_t,ht,.565);t.rod(_t,xt,.143,v),t.rod(xt,ht,.096,d),t.ball(ht,.092,d),t.rod(ht,j,.071,d),t.rod(j,li(j,ht,.403),.075,Cr),t.ball(It(j,.058,0,-.003),[.184,.095,.097],g,vn(.028,.019,ft+tt*.185)),t.ball(It(j,.063,0,-.054),[.184,.101,.042],Cr,vn(0,0,ft+tt*.185))}if(t.ball(W,[.189,.241,.156],v,ut),h===3)for(let $=0;$<12;$++){let tt=$*Rs/6;t.rod(It(W,.154*Cs(tt),.181*es(tt),.006),It(W,.255*Cs(tt),.297*es(tt),-.277),.077,v)}t.rod(W,rt,.192,m),t.ball(li(W,rt,.601),[.191,.264,.343],m,ut);let Ft=It(rt,.04*U,-.219,.018),ae=It(rt,0,.219,.015);t.rod(ae,Ft,.102,m);let z=It(ae,.317+.27*D,.212,.16*D-.224-.168*U),rn=qh(ae,z,.368,.354,It(Rt(),-.66,.712,-.74)),Ht=It(Ft,.694,.037,.222+.098*Z).clone(),Nt=It(Rt(),.623,0,.782).normalize();if(E&&R>0){let $=Rt(E.x,E.y,Pi+E.z),tt=$.clone().sub(Ft),j=tt.clone().normalize(),_t=w?Rt(-.813*S,-.165*S,.517):Rt(-.42*S,-.83*S,x?-.385:.25),ht=Rt(.58*S,.69*S,w?-.648:x?.59:.103),xt=Ft.clone().addScaledVector(_t.normalize(),1.024),Jt=Ft.clone().addScaledVector(ht.normalize(),1.091),at=Un(y/.355),bt=y<0?li(xt,$,sn(P)):li($,Jt,sn(at)),Bt=Jt.clone().sub(xt).multiplyScalar(w?5.85:4.37);bt.addScaledVector(Bt,y<0?.292*P*P*(P-1):.355*at*(at-1)**2),Ht.lerp(bt,R),Nt=y<0?_t.lerp(j,sn(P)).normalize():j.lerp(ht,sn(at)).normalize(),Wh(y)<.024&&(Nt=tt.normalize())}let me=.555,Pt=Ht.clone().sub(Ft),L=Pt.length(),A=Ht.clone().addScaledVector(Nt,-me);if(A.distanceTo(Ft)>.724){let $=Pt.clone().normalize();A=Ft.clone().addScaledVector($,Math.min(.724,L-me)),L>1.279&&(Ht=A.clone().addScaledVector($,me))}let G=qh(Ft,A,.368,.363,It(Rt(),-.594,-.854,w?.316:-.52));for(let[$,tt,j]of[[Ft,G,A],[ae,rn,z]])t.rod($,tt,.074,d),t.ball(tt,.073,d),t.rod(tt,j,.057,d),t.rod($,li($,tt,.462),.103,m),t.ball($,.104,m),t.ball(j,[.071,.068,.086],d);c(A,Ht,h===1?"#fff34b":h===2?"#27263b":"#253050",S),a.hands[h]=Ht.toArray(),t.rod(rt,St,.087,d),t.ball(St,[.146,.14,.174],d,ut),t.ball(bn(St,-X.x*.041,-X.y*.04,.074),[.159,.155,.135],Xh,ut),h===3&&(t.ball(It(St,-.164,0,.09),.087,Xh),t.ball(It(St,-.224,0,-.024),[.078,.067,.164],Xh,vn(0,.4*S+D*.32,ft)));for(let $ of[-1,1])t.ball(It(St,-.008,$*.131,-.006),.036,d);t.rod(It(W,.06,-.185,.075),It(rt,.071,-.21,-.116),.015,Cr)}function f(h){h=Ve(h,jn),t.clear();let u=Hh(h);for(let b=0;b<4;b++)l(b,h,u);let p=Rt(u.x,u.y,u.z+Pi),m=Rt(-u.vx,-u.vy,-u.vz).normalize(),v=m.clone().cross(hi).normalize(),g=m.clone().cross(v).normalize();function d(b,S,y){return p.clone().addScaledVector(m,S).addScaledVector(v,Cs(b)*y).addScaledVector(g,es(b)*y)}t.ball(p,.069,"#fff5bd"),t.rod(d(0,.044,0),d(0,.079,0),.072,"#313652");for(let b=0;b<14;b++){let S=2*Rs*b/14+2*Rs*21*h/jn;t.rod(d(S,.073,.041),d(S,.242,.113),.022,"#fff",!0,!0)}s.position.set(u.x,u.y,.627),s.material.uniforms.alpha.value=.31/(1+.41*u.z),r.position.copy(p),t.commit(),a.shuttle=[u.x,u.y,u.z+Pi],a.shot=u.i}return{tick:f,debug:a}}var Zh=new Map;function Dy(i){if(!Zh.has(i)){let n=function(r,o,a,c){t.push(...r,...o,...a);for(let l=0;l<3;l++)e.push(c.r,c.g,c.b)},t=[],e=[];for(let[r,o,a]of window.ARCHIVE.baskets[i]){let c=new Tt("#"+o);if(r==="f")for(let l=6;l<a.length;l+=3)n(a.slice(0,3),a.slice(l-3,l),a.slice(l,l+3),c);else{let u=function(p,m){let v=Math.PI*m/3;return Rt(Math.cos(v)*a[6],Math.sin(v)*a[6],0).applyQuaternion(h).add(p).toArray()},l=Rt(...a.slice(0,3)),f=Rt(...a.slice(3,6)),h=new en().setFromUnitVectors(hi,f.clone().sub(l).normalize());for(let p=0;p<6;p++){let m=u(l,p),v=u(l,p+1),g=u(f,p+1),d=u(f,p);n(m,v,g,c),n(m,g,d,c)}}}let s=new Me;s.setAttribute("position",new le(t,3)),s.setAttribute("color",new le(e,3)),s.computeVertexNormals(),Zh.set(i,new ee(s,new In({vertexColors:!0,metalness:.18,roughness:.32,side:de})))}return Zh.get(i).clone()}function bd(i,t){let e=Rt(...t.base),n=Rt(...t.tip),s=Math.sign(n.x),r=Dy(t.shape);i.add(r);let o=new Ai(new Bn(1,1,1,8),new In({roughness:.37,metalness:.33}),22);o.frustumCulled=!1,i.add(o);let a=new ke,c=Rt(0,1,0),l=Rt(),f=0;function h(u,p,m,v){l.subVectors(p,u),a.scale.set(m,l.length(),m),a.position.copy(u).lerp(p,.5),a.quaternion.setFromUnitVectors(c,l.normalize()),a.updateMatrix(),o.setColorAt(f,new Tt(v)),o.setMatrixAt(f++,a.matrix)}return u=>{let p=.435*Math.sin(u*.413),m=.5+.5*Math.cos(u*.57),v=n.clone().sub(e).applyAxisAngle(hi,p).multiplyScalar(.929+.097*Math.sin(u*.497)).add(e);v.z=n.z+.255*m-.134,v.x=s*Math.min(Math.abs(v.x),1.206),r.position.copy(v),r.rotation.z=p*.8;let g=Rt(-(v.y-e.y),v.x-e.x,0).normalize(),d=(E,w=0,x=0)=>e.clone().lerp(v,E).addScaledVector(g,w).addScaledVector(hi,x),b=2697275,S=9870262,y=15843954;f=0,h(d(0,0,-.208),d(0,0,-.108),.191,b),h(d(0,0,-.109),d(0,0,-.102),.16,11244287),h(d(0,0,-.107),d(0,0,-.043),.125,S);for(let E of[0,1]){h(d(E,-.102),d(E,.102),E?.049:.067,b);for(let w of[-1,1])h(d(E,.101*w),d(E,.11*w),.025,y)}for(let E of[-1,1]){let w=E*.054;h(d(0,w),d(.61,w),.048,b),h(d(.6,w),d(1,w),.031,S),h(d(.58,w),d(.61,w),.052,S)}h(e,d(.36,0,-.066),.024,b),h(d(.36,0,-.066),d(.84),.013,S),o.count=f,o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}}var{sin:Li,cos:ns,PI:M1}=Math;function Ny(i,t,e,n,s){let r=new Bn(n,.012,1,18,1,!0);r.translate(0,.5,0);let o=new qe({transparent:!0,blending:$i,depthWrite:!1,side:tn,uniforms:{tint:{value:new Tt(e)},power:{value:s}},vertexShader:"varying float height;varying vec3 n;void main(){height=uv.y;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float height;varying vec3 n;uniform vec3 tint;uniform float power;void main(){float radial=pow(abs(normalize(n).z),1.35);float falloff=.28+.72*pow(1.-height,1.8);float fade=1.-smoothstep(.8,1.,height);gl_FragColor=vec4(tint,power*radial*falloff*fade);
#include <colorspace_fragment>
}`}),a=new ee(r,o);i.add(a),a.position.copy(t),a.renderOrder=6;let c=Sn(i,e,.281,.48);c.renderOrder=7,c.position.copy(t);let l=wn(i,e,.8,.8,.57);l.renderOrder=5;let f=Rt(),h=Rt(0,1,0);return(u,p,m,v)=>{f.subVectors(u,t);let g=f.length();a.scale.set(g,g,g),a.quaternion.setFromUnitVectors(h,f.normalize()),o.uniforms.power.value=s*p,c.position.copy(t).addScaledVector(f,.07),c.material.opacity=.64*p,l.position.copy(u),l.visible=m,l.material.uniforms.alpha.value=.72*p;let d=t.clone().addScaledVector(f,-.045),b=t.clone().addScaledVector(f,.083);v.rod(d,b,.055,"#131727"),v.ball(b,.043,e,null,!0)}}function Sd(i,t,e){let n=e.motion,s=t==="41"||t==="44",r=t==="42",o=!s&&!r,[a,c,l]=n.runway,f=n.lift?bd(i,n.lift):null,h=r?["#ff432b","#ffe1b5","#8bdeff","#ff5e3e"]:s?["#52c3ff","#fff5dd","#ff638f","#6deaec"]:t==="43"?["#649dff","#fff0fd","#d745ff","#b1e5ff"]:t==="45"?["#eb66ff","#d2e3ff","#9674ff","#536dff"]:["#823cff","#dbb1ff","#678bff","#f285ff"],u=new Be(i,124),p=[];function m(y,E,w,x){let T=h[E%4],M=nn(y).clone(),_=Ny(i,M,T,w==="tower"?.094:w==="wall"?.063:w==="sky"?.036:.047,w==="tower"?.81:w==="sky"?.88:.78),I=M.x<0?-1:1;p.push(R=>{let P=R*.704+x*.44,U=R*1.146+x*.211,D,N=!0;w==="wall"?x%2?D=Rt(I*(.85+1.48*Li(P)),-1.91+.82*ns(P*1.37),.996):D=Rt(I*(1.67+1.28*ns(P)),-.321+1.78*Li(P),1.463):w==="lip"?(D=Rt(1.62*I*Li(U),-.77+1.019*ns(P*1.249),2.61+1.03*Li(U*.603)),N=!1):w==="sky"?(D=Rt(I*(2.228+.92*ns(P)),1+.58*Li(P),4.16+.295*Li(P*.741)),N=!1):w==="tower"?D=Rt(.204*ns(R*.965),c+.016+(a-c-.106)*(.5+.5*Li(R*.724)),l+.118):D=Rt(.373*I*ns(P),c+.23*Li(U),l+.127);let Z=.6+.24*Li(U*1.11)+.151*ns(P*2.03);_(D,Z,N,u)})}[0,2,5,7].forEach((y,E)=>m(n.bridge[y],E,"wall",E)),o&&n.tower.forEach((y,E)=>m(y,1,"tower",E)),r?([1,6].forEach((y,E)=>m(n.bridge[y],E+1,"sky",E)),[0,3].forEach((y,E)=>m(n.foot[y],E+1,"lip",E+1))):[1,4].forEach((y,E)=>m(n.foot[y],E+1,"lip",E)),s&&[3,4].forEach((y,E)=>m(n.bridge[y],3-E,"ball",E));let v=n.screens.map(y=>Er(i,y,new Ie({side:de,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3})));for(let y of v)y.visible=!1;let g=new Me,d=[],b=[];for(let y=0;y<234;y++){let E=y*2.39996,w=.77+2.48*(y*6703%241)/241,x=w*Math.cos(E)*.865,T=w*Math.sin(E);T>.9||Math.abs(x)<.318||Math.abs(x)<.7&&Math.abs(T-c)<.76||s&&Math.abs(T-c)<.18&&Math.abs(x)<1.52||(d.push(x,T,.909+Math.abs(ns(y))*.129),b.push(E))}g.setAttribute("position",new le(d,3)),g.setAttribute("seed",new le(b,1));let S=new xa(g,new qe({uniforms:{t:{value:0},tint:{value:new Tt(h[2])},size:{value:1.67}},transparent:!0,blending:$i,depthWrite:!1,vertexShader:"uniform float t;uniform float size;attribute float seed;varying float v;void main(){v=.55+.45*sin(seed+position.x*1.26+t*2.16);gl_PointSize=size*(.46+v);gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(.043*sin(t*2.31+seed),0.,.063*v),1.);}",fragmentShader:`varying float v;uniform vec3 tint; void main(){gl_FragColor=vec4(mix(tint,vec3(.95),v*.51),(1.-smoothstep(.19,.5,length(gl_PointCoord-.5)))*v);
#include <colorspace_fragment>
}`}));return i.add(S),{setVideo(y,E){La(v,y,E)},tick(y,E){y+=parseInt(t)*.717,f?.(y),S.material.uniforms.t.value=y,S.material.uniforms.size.value=Un(E.pixels*.0047,1.15,5.82),u.clear();for(let w of p)w(y);for(let w of[-1,1])for(let x=0;x<10;x++){let T=(x/10+y*.49)%1;if(x>5)continue;let _=Rt(w*(o?.182:.152),a+((o?c+.51:c)-a)*T,l+.032);u.ball(_,[.018,.048,.023],h[w===1?1:3],null,!0)}u.commit()}}}var{sin:Yt,cos:be,PI:Qn,abs:Fy}=Math;function Oy(i,t){let e=t.candles.map((s,r)=>{let o=Sn(i,"#ffa034",.873,.47),a=Sn(i,"#fff7ac",.286,.944),c=wn(i,"#ff9725",1.374,1.374,.28);return c.position.set(s[0],s[1],s[2]-.12),{q:o,point:a,p:nn(s),light:c}}),n=new Be(i);return{tick(s){n.clear(),e.forEach(({q:r,p:o,point:a,light:c},l)=>{let f=Yt(l*1.1+7*s)+.44*Yt(11*s+l*9),h=.14+f*.017;a.position.copy(o),a.position.x+=f*.032,r.position.copy(a.position),r.material.opacity=.377+.087*f,c.material.uniforms.alpha.value=.215+.079*f,n.ball(bn(a.position,0,-.021,h*.39),[.049,.044,h],"#fff4a9",vn(0,f*.25,0),!0)}),n.commit()}}}function By(i){let t=new Be(i),e=[wn(i,"#fff7d8",.48,.275,.18),wn(i,"#ffffdf",.46,.26,.34)];return{tick(n){t.clear();for(let s=0;s<32;s++){let r=[-4.48,-4.96,-.25,4.15][s%4],o=[-2.15,.26,-1.091,3.352][s%4],a=(s*.618034+n*(.116+.026*be(s)))%1,c=.051*(.3+.7*Yt(a*Qn)),l=Rt(r+.718*Yt(s*17)+.81*a+.218*Yt(10*a+s),o+.48*Yt(9*a+s)-.53*a,.665+2.21*(1-a));t.ball(l,[c,c*.668,.011],s%2?"#fa89ac":"#f5557c",vn(a*12,s,a*9))}for(let s=0;s<12;s++){let r=(n*.471+s*.578)%1,o=-2.614+s*.539%1*1.48,a=-3.111+.82*(s%5)-r*.761;t.ball([o,a,.689+.037*(s%5)],[.183*Yt(r*Qn)+.023,.028,.009],s%3?"#bfe6e9":"#f7fff2",null,!0)}for(let s=0;s<2;s++){let r=Ve(n*.49+.438*s,1);e[s].position.set(-1.79+s*.426,-1.466-r*.712,.81),e[s].material.uniforms.alpha.value=.483*Yt(r*Qn)}t.commit()}}}function wd(i,t,e=-1){let n=new Be(i),s="#263c51",r="#efc773",o="#e84b22",a="#105d46",c="#fff6de";return{tick(l){if(n.clear(),e<0)for(let g of[-1,1]){let T=function(M,_,I){return Rt(M,_,I).applyQuaternion(x).add(E)},d=.5+.332*g*be(l*.409),b=-5.24+4.282*d,S=.317-.27*d+g*.114,y=4.492-1.64*d-.28*Yt(Qn*d),E=Rt(b,S,y),w=.047*Yt(l*2+g),x=vn(.022*Yt(l),w,0);n.rod(E,T(0,0,-.347),.022,"#373543"),n.box(E,[.19,.091,.079],s,x),n.box(T(0,0,-.556),[.567,.436,.376],s,x);for(let M of[-.352,-.759])n.box(T(0,0,M),[.607,.483,.109],o,x);for(let M of[-1,1])for(let _ of[-1,1])n.rod(T(.23*M,.206*_,-.757),T(.23*M,.206*_,-.362),.029,"#809398");n.box(T(0,-.219,-.46),[.423,.015,.025],"#7f9daa",x)}if(e<0){n.commit();return}let f=2.875+1.18*Yt(l*.364),h=-1.276+.109*be(l*.364),u=.863+.021*Yt(l*1.71),p=Rt(f,h,u),m=vn(.019*be(l*2.6),.021*Yt(l*1.492),-.097+.056*Yt(l*.364)),v=(g,d,b)=>Rt(g,d,b).applyQuaternion(m).add(p);n.ball(v(0,0,.115),[1.32,.445,.244],a,m),n.box(v(0,0,.194),[2.217,.747,.163],a,m);for(let g of[-1,1])n.ball(v(g*1.13,0,.176),[.248,.333,.143],a,m);for(let g=0;g<2;g++){let d=.274+.296*g;n.box(v(0,0,d),[2.52-.201*g,.8,.082],c,m),n.box(v(0,0,d+.139),[2.128,.647,.242],s,m);for(let b of[-1,1]){n.box(v(0,b*.35,d+.067),[2.168,.067,.077],g?c:a,m);for(let S=-6;S<=6;++S)n.box(v(S*.176,b*.338,d+.148),[.036,.043,.245],c,m)}}n.box(v(0,0,.854),[2.306,.835,.095],c,m),n.box(v(0,0,.966),[.476,.415,.18],a,m),n.rod(v(0,0,1.046),v(0,0,1.54),.022,r),n.box(v(-.118,0,1.47),[.226,.022,.114],o,m);for(let g=0;g<7;g++){let d=Ve(l*.81+g*.271,1),b=g%2?1:-1,S=-Math.sign(be(l*.364))*1.24,y=Un(Fy(be(l*.364))*.9),E=v(S*(.79+.27*d),b*(.29+.32*d),-.044);n.ball(E,[.218*(1-d)*y+.011,.031,.012],"#d7fff5",m,!0)}n.commit()}}}function zy(i,t){let e=new Be(i),n=Sn(i,"#ffce71",.573,.75);return{tick(s,r){e.clear();let o=r.day??s*13.7%366,a=Math.floor(o),c=t.path[a];n.position.copy(nn(c));for(let h=0;h<10;h++){let u=t.path[Ve(a-h,366)];e.ball(u,[.049,.114,.038],"#fff6d0",null,!0)}let l=Math.atan2(c[1],c[0]),f=Rt(2.828*be(l),2.828*Yt(l),.779);e.rod(f,bn(f,.881*be(l),.881*Yt(l)),.023,"#f99536",!0),e.ball(f,.066,"#fbe995",null,!0),e.commit()}}}function ky(i,t){let e=new Be(i),n=Sn(i,"#fff1c3",1.991,.27);n.position.set(-2.927,-.969,4.88);let s=wn(i,"#ffdaa5",3.82,4.064,.324);return s.position.set(-3.027,-.464,.716),{tick(r){e.clear(),n.material.opacity=.24+.078*be(1.832*r),s.material.uniforms.alpha.value=.349+.051*be(1.832*r);let o=Math.floor(r*2.6)%17;Math.cos(r*4.47)>.05?e.box(t.cursor,[.139,.025,.211],"#ffffdc",vn(-.415,0,0),!0):e.box(t.cursor,[.145,.035,.213],"#252535",vn(-.415,0,0),!0);for(let a=0;a<5;a++){let c=Ve(o+a,17);e.ball([-.114+.256*c,-.556+.27*(a%4),1.37+.041*(a%4)],[.067,.043,.017],"#ff7542",null,!0)}e.commit()}}}function Vy(){let i=document.createElement("canvas");i.width=768,i.height=632;let t=i.getContext("2d");t.fillStyle="#ffa16f",t.fillRect(0,0,768,632),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#49201a";function e(s,r,o,a=750){t.font=a+" "+o+'px "Microsoft YaHei",sans-serif',t.fillText(s,384,r,694)}e("AI  提效结算单",88,54),e("2026.12.14   /   NO. 0529",175,29,500),e("已节省 1 人",306,113,900),e("策划   建模   网页   文案",457,38);for(let s=34;s<734;s+=23)t.fillRect(s,222,17,3),t.fillRect(s,396,17,3);for(let s=72;s<696;s+=7)t.fillRect(s,519,1+s*41%6,58);let n=new ci(i);return n.colorSpace=Ae,n}function Hy(i,t){let e=new Be(i),n=t.receipt.map(nn),s=Er(i,n,new Ie({map:Vy(),side:de,polygonOffset:!0,polygonOffsetUnits:-3,polygonOffsetFactor:-2})),r=["#dfa26f","#77a07c","#8cbad7","#462578","#feefdc","#47b499","#698d9e","#ee8148","#323746"],o=Sn(i,"#ff8233",.337,.44);return o.position.set(-3.442,.386,4.578),{tick(a,c){let l=c.printAge??Ve(a+4.31,10.75),f=c.printAge!=null?sn((l-.041)/1.68):sn(l/2.48)*(1-sn((l-9.62)/.943));s.visible=f>.003;let h=s.geometry.getAttribute("uv"),u=s.geometry.getAttribute("position");for(let m of[0,1]){h.setXY(m,m,f);let v=li(n[m],n[3-m],f);u.setXYZ(3-m,v.x,v.y,v.z)}h.needsUpdate=u.needsUpdate=!0,s.frustumCulled=!1,e.clear();let p=-1.073-.814*sn((l-.101)/2.913)+.063*be(.912*a);e.box([-2.31,p,1.935],[2.503,2.503,.057],"#fff2dc");for(let m=0;m<9;m++){let v=-2.31+(m%3-1)*.795,g=p+(1-Math.floor(m/3))*.794;e.box([v,g,1.979],[.746,.746,.024],r[m]),m===4?(e.box([v,g,2],[.202,.024,.011],"#444"),e.box([v,g,2],[.023,.205,.011],"#444")):(e.ball([v-.157,g+.155,2],[.113,.113,.012],"#fff2d6"),e.box([v+.084,g-.108,2],[.418,.156,.021],m%2?"#ddecd5":"#b9775e",vn(0,0,.28)))}for(let m=0;m<14;m++){let v=-2.96+Ve(m*.274-a*.45,3.836);for(let g of[-1,1])e.box([-2.31+g*1.708,v,1.872],[.127,.066,.029],m%4===0?"#ffc580":"#83949a")}o.material.opacity=.52+.392*Yt(a*3.45),e.commit()}}}function Gy(i,t){for(let e=0;e<2;e++){let n=Ve(t/(e?7.3:6.7)+(e?.236:.601),1),s=2.38-6.23*n,r=8.38*n+e*2,o=(e?.829:-1.39)+(e?.549:.486)*Yt(r),a=1.438+.192*s,c=Un(Math.min(n,1-n)*13,0,1),l=-.54*be(r)+(e?1.14:.01),f=(g,d,b)=>Rt(o+c*(g*be(l)-d*Yt(l)),s+c*(d*be(l)+g*Yt(l)),a+c*(b+.192*(g*Yt(l)+d*be(l)))),h=vn(.19,0,l),u=e?"#185c92":"#d84026",p=e?"#17374e":"#393442";if(e){i.box(f(0,0,.049),[.315*c,1.424*c,.06*c],"#146677",h);for(let g of[-1,1])i.ball(f(0,.692*g,.047),[.158*c,.132*c,.048*c],"#49b9b6",h)}else for(let g of[-1,1])i.box(f(.127*g,0,.04),[.103*c,1.314*c,.059*c],u,h),i.box(f(.127*g,-.642,.087),[.098*c,.172*c,.048*c],"#ff7049",vn(.19-.304,0,l));let m=-.131*Yt(r),v=.612-.086*be(2*r);for(let g of[-1,1]){let d=f(e?0:g*.127,e?g*.255:0,.115),b=f(m*.36+g*.152,e?g*.228-.067:-.134,v*.493),S=f(m+g*.078,.018,v);i.ball(d,[.085*c,.139*c,.091*c],p,h),i.rod(d,b,.077*c,p),i.rod(b,S,.094*c,p);let y=f(m+g*(e?.486:.393),-.287+g*.078*be(r),v+.067+g*.105*Yt(r));i.rod(f(m+g*.119,-.072,v+.31),y,.067*c,u),i.ball(y,.075*c,p),e||i.rod(y,f(g*.464,.311,.041),.0123*c,"#404153");for(let E=0;E<8;E++){let w=Ve(E*.125+t*2.6,1);i.ball(f((.127+.295*w)*g,w*.64,.035+.103*Yt(w*Qn)),.047*(1-w)*c,"#fff",null,!0)}}i.rod(f(m,.018,v-.052),f(m*1.34,-.093,v+.298),.183*c,u),i.ball(f(m*1.36,-.104,v+.528),.184*c,"#f8f2eb"),i.ball(f(m*1.36,-.254,v+.51),[.152*c,.052*c,.066*c],"#234363",h),i.ball(f(m*1.36,-.109,v+.708),.046*c,u)}}function Ha(i,t,e){let n=e==="24"||e==="25",s=e==="24"?[-2.321,-3.694,1.023]:[-.625,-2.19,1.041],r=n?[-1,1].map(c=>{let l=Sn(i,"#ffdd95",.948,.51);return l.material.depthTest=!1,l.renderOrder=102,l.position.copy(bn(s,.014,c*.168,0)),l}):[],o=new Be(i,172),a=(t.actions??[]).map(({p:c,kind:l,color:f})=>{if(!["flash","lights","lamp","ring","prize"].includes(l))return null;let h=Sn(i,f,l==="lamp"?1.11:1.49,.38);return h.position.copy(nn(c)),h});return{tick(c,l){if(o.clear(),t.ski&&Gy(o,c),n){let f=.42+.371*be(c*1.137);for(let u of r)u.material.opacity=f;let h=e==="24"?[-.67,-3.172,1.735]:[.233,-1.015,1.292];for(let u=-3;u<=3;u++){let p=.5+.5*be(2*c-u*.665);o.ball(bn(h,u*.195,0,0),.04+p*.022,"#ffe491",null,!0)}}for(let[f,{p:h,kind:u,color:p,r:m=1,w:v=2.66}]of(t.actions??[]).entries()){let g=c+Number(e)*.371+f*2.23,d=g*1.627,b=Ve(g*.428,1),S=(w,x,T,M,_=p)=>o.ball(bn(h,w,x,T),M,_,null,!0),y=(w,x,T,M,_,I,R=.015,P=p)=>o.rod(bn(h,w,x,T),bn(h,M,_,I),R,P,!0,!0),E=a[f];if(E&&(E.material.opacity=e==="08"?.121+.092*Yt(d):u==="flash"?Math.exp(-b*24)*.8+.107+.08*Yt(d+.39):.16+.244*(1+Yt(d*1.74))),u!=="lamp"){if(u==="snow")for(let w=0;w<25;w++)S(2.956*Yt(w*16)+.166*Yt(d+w),2.279*be(1.71*w),1.291-Ve(c*.888+w*.387,3.22),.019+.009*be(w));else if(u==="steam")for(let w=0;w<12;w++){let x=Ve(c*.681+w/12,1);S(.186*Yt(w+x*4)+x*.25*be(x*4+w),.19*be(w),.03+x*.685,.026*Yt(x*Qn),w%2?"#ffead6":p)}else if(u==="spark"){let w=Ve(g*.503,1),x=(1-(1-w)**3)*(e==="91"?.74:1.413);for(let T=0;T<29;T++){let M=T*2.3999,_=be(T)*.226,I=Yt(M)*x,R=_*x,P=be(M)*x;y(I,R,P-w*w*.453,I*.915,R*.91,P*.915-w*w*.48,.021*(1-w*w),T%4?p:"#fff8d1")}}else if(u==="lights"||u==="flash"||u==="prize"){if(u==="flash"&&b>.126){S(0,-.025,0,.048+.024*Yt(d));continue}let w=u==="flash"?.35*(1-b*8):.081+.068*(1+Yt(d*2));y(-w,0,0,w,0,0,.018),y(0,0,-w,0,0,w,.019)}else if(u==="turntable"||u==="orbital"||u==="spin")for(let w=0;w<7;w++){let x=d-w*.129,T=u==="spin"?.352:m,M=u==="turntable";S(T*be(x),M?T*Yt(x):-.022,M?.05:T*Yt(x),.058-w*.007)}else if(u==="water"&&!n||u==="ring")for(let w=0;w<6;w++){let x=Ve(g*.454+.583*w,1);u==="water"?S(1.56*Yt(w*8)+.261*x,.143*be(w*7),.014,[.152*Yt(Qn*x),.027,.011]):S(.49*be(w*Qn/3+c),-.084,.33*Yt(w*Qn/3+c),.031+.021*Yt(d))}else if(u==="notes")for(let w=0;w<3;w++){let x=Ve(c*.481+w*.317,1),T=(w-1)*1.513+.198*Yt(6*x),M=x*.82-.44,_=Yt(x*Qn);S(T,0,M,[.078*_,.024,.055*_]),y(T+.06*_,0,M,T+.06*_,0,M+.226*_,.018*_),y(T+.06*_,0,M+.226*_,T+.169*_,0,M+.176*_,.025*_)}else if(u==="festival")for(let w=0;w<15;w++){let x=Ve(c*.486+w*.741,1),T=w*2.4,M=e==="01"?5.901:1.921;S(M*Yt(T),M*be(T),.199+x*.911,.038*Yt(Qn*x),w%2?"#ffd67f":"#fff5e0")}else if(u==="chat"||u==="love")for(let w=0;w<3;w++)S((w-1)*.223,-.122,.166+.065*Yt(d*2-w),.057);else if(u==="timeline"){let w=(b*2-1)*m;y(w,-.26,-.419,w,-.26,.382,.023),S(w,-.261,.374,.064)}else if(u==="scan")y(-v/2,-.157,.56-b,v/2,-.157,.56-b,.021);else if(u==="data")for(let w=0;w<6;w++)S((Ve(b+w*.055,1)*2-1)*m,-.168,.033,.022+w*.004)}}o.commit()}}}function Ga(i,t,e){if(e.screens)return Sd(i,t,e);let n={"01":Oy,"02":By,"03":wd,31:wd,"06":Md,"07":zy,81:ky,"09":Hy}[t],s=e.motion;if(s.ride)return gd(i,s);if(s.lobby)return md(i,Ha(i,s,t));if(s.aperture)return pd(i,s,Ha(i,s,t));if(!n)return dd(i,s,Ha(i,s,t));let r=n(i,s,t==="31"?1:-1);if(t!=="01")return r;let o=Ha(i,s,t);return{tick(a,c){r.tick(a,c),o.tick(a,c)}}}var Hn=Uint8Array,Rr=Uint16Array,Wy=Int32Array,Td=new Hn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ad=new Hn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Xy=new Hn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ed=function(i,t){for(var e=new Rr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Wy(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Cd=Ed(Td,2),Rd=Cd.b,qy=Cd.r;Rd[28]=258,qy[258]=28;var Id=Ed(Ad,0),Yy=Id.b,P1=Id.r,Kh=new Rr(32768);for(xe=0;xe<32768;++xe)Ui=(xe&43690)>>1|(xe&21845)<<1,Ui=(Ui&52428)>>2|(Ui&13107)<<2,Ui=(Ui&61680)>>4|(Ui&3855)<<4,Kh[xe]=((Ui&65280)>>8|(Ui&255)<<8)>>1;var Ui,xe,po=function(i,t,e){for(var n=i.length,s=0,r=new Rr(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Rr(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Rr(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],f=t-i[s],h=o[i[s]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)a[Kh[h]>>c]=l}else for(a=new Rr(n),s=0;s<n;++s)i[s]&&(a[s]=Kh[o[i[s]-1]++]>>15-i[s]);return a},mo=new Hn(288);for(xe=0;xe<144;++xe)mo[xe]=8;var xe;for(xe=144;xe<256;++xe)mo[xe]=9;var xe;for(xe=256;xe<280;++xe)mo[xe]=7;var xe;for(xe=280;xe<288;++xe)mo[xe]=8;var xe,Pd=new Hn(32);for(xe=0;xe<32;++xe)Pd[xe]=5;var xe;var Zy=po(mo,9,1);var Jy=po(Pd,5,1),Jh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ti=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},$h=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},$y=function(i){return(i+7)/8|0},Ky=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Hn(i.subarray(t,e))};var jy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ei=function(i,t,e){var n=new Error(t||jy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ei),!e)throw n;return n},Qy=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Hn(0);var o=!e,a=o||t.i!=2,c=t.i;o&&(e=new Hn(s*3));var l=function(ue){var Ft=e.length;if(ue>Ft){var ae=new Hn(Math.max(Ft*2,ue));ae.set(e),e=ae}},f=t.f||0,h=t.p||0,u=t.b||0,p=t.l,m=t.d,v=t.m,g=t.n,d=s*8;do{if(!p){f=ti(i,h,1);var b=ti(i,h+1,3);if(h+=3,b)if(b==1)p=Zy,m=Jy,v=9,g=5;else if(b==2){var w=ti(i,h,31)+257,x=ti(i,h+10,15)+4,T=w+ti(i,h+5,31)+1;h+=14;for(var M=new Hn(T),_=new Hn(19),I=0;I<x;++I)_[Xy[I]]=ti(i,h+I*3,7);h+=x*3;for(var R=Jh(_),P=(1<<R)-1,U=po(_,R,1),I=0;I<T;){var D=U[ti(i,h,P)];h+=D&15;var S=D>>4;if(S<16)M[I++]=S;else{var N=0,Z=0;for(S==16?(Z=3+ti(i,h,3),h+=2,N=M[I-1]):S==17?(Z=3+ti(i,h,7),h+=3):S==18&&(Z=11+ti(i,h,127),h+=7);Z--;)M[I++]=N}}var H=M.subarray(0,w),et=M.subarray(w);v=Jh(H),g=Jh(et),p=po(H,v,1),m=po(et,g,1)}else ei(1);else{var S=$y(h)+4,y=i[S-4]|i[S-3]<<8,E=S+y;if(E>s){c&&ei(0);break}a&&l(u+y),e.set(i.subarray(S,E),u),t.b=u+=y,t.p=h=E*8,t.f=f;continue}if(h>d){c&&ei(0);break}}a&&l(u+131072);for(var W=(1<<v)-1,J=(1<<g)-1,rt=h;;rt=h){var N=p[$h(i,h)&W],St=N>>4;if(h+=N&15,h>d){c&&ei(0);break}if(N||ei(2),St<256)e[u++]=St;else if(St==256){rt=h,p=null;break}else{var X=St-254;if(St>264){var I=St-257,ot=Td[I];X=ti(i,h,(1<<ot)-1)+Rd[I],h+=ot}var ft=m[$h(i,h)&J],ut=ft>>4;ft||ei(3),h+=ft&15;var et=Yy[ut];if(ut>3){var ot=Ad[ut];et+=$h(i,h)&(1<<ot)-1,h+=ot}if(h>d){c&&ei(0);break}a&&l(u+131072);var Lt=u+X;if(u<et){var Ot=r-et,It=Math.min(et,Lt);for(Ot+u<0&&ei(3);u<It;++u)e[u]=n[Ot+u]}for(;u<Lt;++u)e[u]=e[u-et]}}t.l=p,t.p=rt,t.b=u,t.f=f,p&&(f=1,t.m=v,t.d=m,t.n=g)}while(!f);return u!=e.length&&o?Ky(e,0,u):e.subarray(0,u)};var t_=new Hn(0);var e_=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&ei(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&ei(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Ld(i,t){return Qy(i.subarray(e_(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var n_=typeof TextDecoder<"u"&&new TextDecoder,i_=0;try{n_.decode(t_,{stream:!0}),i_=1}catch{}async function go(i){let t;if(Uint8Array.fromBase64)t=Uint8Array.fromBase64(i);else{let n=atob(i);t=new Uint8Array(n.length);for(let s=0;s<t.length;s++)t[s]=n.charCodeAt(s)}if(t[0]===103&&t[1]===108&&t[2]===84&&t[3]===70)return t.buffer;if(typeof DecompressionStream=="function")try{let n=new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate"));return await new Response(n).arrayBuffer()}catch{}let e=Ld(t);return e.byteLength===e.buffer.byteLength?e.buffer:e.slice().buffer}function Ud(i){return new Promise((t,e)=>{let n=document.createElement("script");n.async=!0,n.src=i,n.onerror=()=>{n.remove(),e(Error(i))},n.onload=()=>{n.remove(),t()},document.head.append(n)})}var Qh=new Map,jh=new Map,tu=new Map,s_=new Set(Object.values(K.chapters).flatMap(i=>(i.gallery||[]).map(([t])=>t)));window.__alley=(i,t)=>Qh.set(i,t);window.__surface=(i,t)=>tu.set(i,t);async function r_(i){let t=K.walk.surfaces[i];return jh.has(t)||jh.set(t,(async()=>{let e=new Image;location.protocol!=="file:"&&s_.has(i)?e.src="album/"+i:(await Ud("walk/"+t+".js"),e.src=tu.get(t),tu.delete(t)),await e.decode();let n=new Ge(e);return n.needsUpdate=!0,n.colorSpace=Ae,n.anisotropy=2,n})()),jh.get(t)}var Wa=new In({flatShading:!0,vertexColors:!0,side:de,metalness:.082,roughness:.696});Wa.onBeforeCompile=i=>{i.vertexShader=`attribute float lamp; varying float vLamp;
`+i.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vLamp=lamp;`),i.fragmentShader=`varying float vLamp;
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vLamp*1.33;`)};Wa.customProgramCacheKey=()=>"nineteenSurfaces";var o_=Uint8Array.from({length:256},(i,t)=>Math.round((t<=10?t/3294.6:((t/255+.055)/1.055)**2.4)*255));function a_(i,t){let e=new Me,n=t.n,s=new Uint8Array(i,0,4*n),r=new Int16Array(i,n*4,n*3),o=new Float32Array(3*n),a=new Uint8Array(3*n),c=new Uint8Array(n);for(let u=0;u<n;u++){for(let p=0;p<3;p++)o[u*3+p]=r[u*3+p]/t.step,a[u*3+p]=o_[s[u*4+p]];c[u]=s[u*4+3]}let l=n<65536?Uint16Array:Uint32Array,f=n*10,h=f%l.BYTES_PER_ELEMENT?new l(i.slice(f)):new l(i,f,3*t.tri);for(let u=1;u<h.length;u++)h[u]+=h[u-1];return e.setAttribute("position",new Re(o,3)),e.setAttribute("color",new Re(a,3,!0)),e.setAttribute("lamp",new Re(c,1,!0)),e.setIndex(new Re(h,1)),e}async function Dd(i){Qh.has(i.k)||await Ud("walk/"+i.k+".js");let t=Qh.get(i.k),e=new Oe;e.name="street-"+i.k,e.rotation.x=-Math.PI*.5;let n={31:.8,39:.33}[i.k],s=n==null?Ii(i.x,i.z)+.035-i.base:-n*i.s;e.position.set(i.x-i.ox,s,i.z+i.oz),e.scale.setScalar(i.s);let r=new ee(a_(await go(t.mesh),t),Wa);r.castShadow=!0,r.receiveShadow=!0,r.name="structure",e.add(r),await Promise.all(Object.entries(t.tex).map(async([a,c])=>{let[l,f]=await Promise.all([go(c),r_(a)]),h=new Me,u=new Ms(new Float32Array(l),5);h.setAttribute("position",new Ti(u,3,0)),h.setAttribute("uv",new Ti(u,2,3));let p=new ee(h,new Ie({map:f,side:de,alphaTest:.15,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));p.name="art",e.add(p)}));let o=Ga(e,i.k,i.c);return{root:e,motion:o}}function Xa(i){i.root&&(i.motion?.setVideo?.(null),i.root.removeFromParent(),i.root.traverse(t=>{t.isSprite||t.geometry?.dispose(),t.material!==Wa&&(t.material?.map&&!t.material.map.isVideoTexture&&t.name!=="art"&&t.material.map.dispose(),t.material?.dispose()),t.isInstancedMesh&&t.dispose()}),i.root=i.motion=i.pose=i.linked=null)}var{PI:eu,cos:qa,sin:Ya,hypot:Nd,abs:q1}=Math;function c_(i){let t=K.land,e=(t.width-1)/Ln,n=(t.height-1)/Ln,s=new _n(t.W*Qt,t.H*Qt,e,n),r=s.getAttribute("position");for(let l=0;l<=n;l++)for(let f=0;f<=e;f++)r.setZ(l*(e+1)+f,t.data[(l*t.width+f)*Ln]*Qt);r.needsUpdate=!0,s.computeVertexNormals();let o=new xr({color:"#9cbf94",side:de}),a=new ee(s,o);a.rotation.x=-eu/2,a.position.set(kn(t.X+t.W*.5),0,Vn(t.Y+t.H*.5)),a.receiveShadow=!0,i.add(a);let c=document.createElement("script");return window.__terrain=l=>{new _r().load(l,f=>{f.colorSpace=Ae,f.anisotropy=4,o.map=f,o.color.set("#ffffff"),o.needsUpdate=!0,window.dispatchEvent(new Event("finish-model"))})},c.onload=c.onerror=()=>c.remove(),c.src="map/paving.js",document.head.append(c),a}function l_(i){let t=K.land,e=(t.waterLevel??0)*Qt,n={uTime:{value:0},uShallow:{value:new Tt("#64d2cf")},uDeep:{value:new Tt("#278db0")},uSun:{value:new Tt("#fff5d6")}},s=new qe({transparent:!0,depthWrite:!1,side:oi,uniforms:n,vertexShader:`
      varying vec3 vWorld;
      void main(){
        vec4 wp=modelMatrix*vec4(position,1.0);
        vWorld=wp.xyz;
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:`
      uniform float uTime;
      uniform vec3 uShallow,uDeep,uSun;
      varying vec3 vWorld;
      void main(){
        vec2 p=vWorld.xz;
        float w1=sin(p.x*0.37+uTime*1.15)*cos(p.y*0.31-uTime*0.82);
        float w2=sin((p.x*0.58-p.y*0.51)+uTime*1.65)*0.5;
        float w3=cos((p.x*1.12+p.y*0.94)-uTime*2.1)*0.25;
        float wave=w1+w2+w3;
        float dist=clamp(length(p-vec2(25.0,10.0))/260.0,0.0,1.0);
        vec3 col=mix(uShallow,uDeep,smoothstep(0.12,0.85,dist));
        float glint=smoothstep(1.12,1.62,wave)*0.48;
        float shimmer=smoothstep(0.35,1.25,w1*0.6+w2)*0.11;
        col+=uSun*(glint+shimmer);
        float alpha=clamp(0.74+dist*0.14+glint*0.22,0.72,0.94);
        gl_FragColor=vec4(col,alpha);
        #include <colorspace_fragment>
      }`}),r=new ee(new _n(1880,1880),s);if(r.rotation.x=-eu/2,r.position.y=e,r.renderOrder=2,i.add(r),t.stream?.length>2){let o=t.stream,a=[],c=[],l=23*Qt;for(let u=0;u<o.length;u++){let[p,m,v,g]=o[u],d=kn(p),b=Vn(m),S=v*Qt,y=-Ya(g)*l,E=qa(g)*l;if(a.push(d-y,S,b-E,d+y,S,b+E),u>0){let w=(u-1)*2;c.push(w,w+2,w+1,w+1,w+2,w+3)}}let f=new Me;f.setAttribute("position",new le(a,3)),f.setIndex(c),f.computeVertexNormals();let h=new ee(f,s);h.renderOrder=2,i.add(h)}if(t.pools?.length){let o=new In({color:"#eef6f7",roughness:.38,metalness:.06});for(let[a,c,l,f,h,u]of t.pools){let p=kn(a+l*.5),m=Vn(c+f*.5),v=l*Qt,g=f*Qt,d=new ee(new _n(v,g),s);d.rotation.x=-eu/2,d.position.set(p,h*Qt,m),d.renderOrder=2,i.add(d);let b=1.05,S=Math.max(.5,(u-h+4)*Qt),y=(u-1.5)*Qt;for(let[E,w,x,T]of[[0,-g/2-b/2,v+b*2,b],[0,g/2+b/2,v+b*2,b],[-v/2-b/2,0,b,g],[v/2+b/2,0,b,g]]){let M=new ee(new Jn(x,S,T),o);M.position.set(p+E,y,m+w),M.castShadow=!0,M.receiveShadow=!0,i.add(M)}}}return o=>{n.uTime.value=o}}function h_(i){let t=K.land,e=new oe,n=new en,s=new O,r=new O,o=new gn,a=[],c=(p,m,v,g,d,b,S,y)=>{o.set(0,-S,0,"YXZ"),n.setFromEuler(o),s.set(p,m,v),r.set(g,d,b),e.compose(s,n,r),a.push([e.clone(),y])};if(t.decks?.length)for(let p=0;p<t.decks.length;p++){let[m,v,g,d,b,S,y]=t.decks[p],E=p%3*.012,w=kn(m),x=Vn(v),T=g*Qt+E,M=d*Qt,_=S*Qt,I=qa(b),R=Ya(b);c(w,T,x,_,.28,M,b,"d9a270");for(let P of[-1,1]){let U=-R*(M*.46)*P,D=I*(M*.46)*P;c(w+U,T-.16,x+D,_+.06,.34,.22,b,"8c583c");let N=Oa(w+U,x+D),Z=Math.max(1.2,T-N+1.2);c(w+U,T-Z*.5-.15,x+D,.26,Z,.26,b,"6d432e"),y&&(c(w+U,T+.58,x+D,.16,1.05,.16,b,"9a6242"),c(w+U,T+1.06,x+D,_+.08,.13,.15,b,"e5b584"),c(w+U,T+.56,x+D,_+.05,.07,.09,b,"ba8154"))}}if(t.walls?.length){let p=[["d9b484","f6e2be"],["cad9dd","f3fafb"],["273052","4f6399"],["8b9aa1","c9d3cf"]];for(let[m,v,g,d,b,S,y]of t.walls){let[E,w]=p[y]||p[3],x=kn(m),T=Vn(v),M=g*Qt,_=d*Qt,I=Math.max(.55,_-M),R=S*Qt;c(x,M+I*.5,T,R,I,.86,b,E),c(x,_+.11,T,R+.08,.24,1.12,b,w)}}if(t.curbs?.length){let p=["e6dac0","d7e7ea","d99e7e"];for(let[m,v,g,d,b,S,y]of t.curbs){if(Nd(m-2040,(v-1518)/.82)<525)continue;let E=kn(m),w=Vn(v),x=g*Qt+.12,T=S*Qt,M=(d*.5+2.5)*Qt,_=qa(b),I=Ya(b),R=p[y]||p[0];for(let P of[-1,1])c(E-I*M*P,x,w+_*M*P,T,.28,.48,b,R)}}if(!a.length)return null;let l=new Jn(1,1,1),f=new xr({flatShading:!0}),h=new Ai(l,f,a.length),u=new Tt;return a.forEach(([p,m],v)=>{h.setMatrixAt(v,p),h.setColorAt(v,u.set("#"+m))}),h.castShadow=!0,h.receiveShadow=!0,h.computeBoundingSphere(),i.add(h),h}function u_(i){let t=K.land,e=new ke,n=new Tt,s={},r=new Map,o=[],a=new xr({flatShading:!0}),c=new Ie;function l(u,p,m,v,g,d=!1){var R;let b=kn(p),S=Vn(m),y=Math.floor(b/68)+","+Math.floor(S/68);r.has(y)||r.set(y,{x:68*Math.floor(b/68)+34,z:68*Math.floor(S/68)+34,parts:{},cut:[],group:new Oe});let E=r.get(y),w=Oa(b,S),x=u==="boat"||u==="reef"||u==="waterlantern"?Math.max(w,(t.waterLevel??0)*Qt-.08):Ii(b,S),T=qa(v),M=Ya(v),_=Qt*g,I=d?u.startsWith("hedge")?3.68:Math.max(2.13,g*3.03):{shade:5.69,terminal:5.62,gate:5.46,bridge:4.73,arch:5.55,stop:4.6,bus:4.93,boat:4.3,palm:3.48,sakura:3.5,mctree:3.1,shrub:3.6,boulder:2.2,snowrock:2.3,reef:2,reed:1.1,waterlantern:1.1,bollard:.9,lantern:1.4,umbrella:2.6,skirack:2.2,mcblock:1.4,node:1.6,balloon:1.6,flag:1.4,blue:.96,gold:.96,pink:.96,lamp:1.25}[u]||3.18;if(!(d&&Xe.some(P=>Bh(b,S,P)<I))&&!(!d&&["blue","gold","pink","lamp","bench","shrub","boulder","snowrock","reed","bollard","lantern","mcblock","node","balloon","flag"].includes(u)&&Xe.some(P=>Bh(b,S,P)<.55))){!d&&["board","compass","bus","stop","parcel","bicycle","bench","shrub"].includes(u)&&o.push({x:b,z:S,rx:u==="bus"?1.86:u==="bench"?2.22:1.14,rz:u==="bus"?4.67:.86,circle:!1});for(let[P,U,D,N,Z,H,et,W,J,rt,St]of t.kits[u]){let X=P+(St?"*":"");e.position.set(b+(D*T-N*M)*_,x+Z*_,S+(D*M+N*T)*_),e.scale.set(H*_,W*_,et*_),e.rotation.set(0,-v-J,-rt,"YXZ"),e.updateMatrix(),((R=E.parts)[X]??(R[X]=[])).push([e.matrix.clone(),U,b,S,I])}}}for(let[u,p,m,v,g]of t.trees)l(u+g,p,m,(g+.31)*.347,v/70,!0);for(let[u,p,m,v,g]of t.props)l(u,p,m,v,g);let f=new oe().makeScale(0,0,0);for(let u of r.values()){for(let[p,m]of Object.entries(u.parts)){let v=p[0],g=p.endsWith("*"),d=s[v]??(s[v]=v==="b"?new Jn:v==="c"?new Bn(.5,.5,1,8):v==="p"?new Ma(.5,1,7):new ba(.5,0)),b=new Ai(d,g?c:a,m.length);m.forEach(([S,y],E)=>{b.setMatrixAt(E,S),b.setColorAt(E,n.set("#"+y))}),b.castShadow=!g,b.receiveShadow=!g,b.computeBoundingSphere(),u.group.add(b),u.cut.push({mesh:b,items:m,cuts:new Set})}i.add(u.group)}let h=Array.from(r.values());return{hits:o,update(u,p,m){let v=Math.max(195,m*2.6+120);for(let g of h)g.group.visible=Nd(g.x-u,g.z-p)<v}}}function f_(i){return()=>{}}function Fd(i){let t=c_(i),e=l_(i),n=h_(i),s=u_(i),r=f_(i);return{hits:s.hits,land:t,arch:n,tick(o,a,c,l,f=0){s.update(o,a,c),r(l),e(f)}}}var{PI:Za,cos:Od,sin:nu,hypot:is,min:iu,max:an,tan:Ja}=Math,d_=(i,t)=>As(i/Qt+2040,t/Qt+1520),ve=new O,Is=()=>innerWidth<innerHeight?43:31,su=142,Ps=()=>innerWidth<innerHeight?91:68,ru=()=>{let i=innerWidth,t=innerHeight,e=i/t,n=2*Ja((i<t?54:46)*Za/360);return an(530/(n*e)+56,420/(n*an(.55,1-(t<510?99:144)/t))+46)};function Bd(i){let t=e=>(e=Fe(e),e*e*(3-2*e));return .405+.3*t((i-29)/103)+.658*t((i-132)/252)}var ss=i=>i.k==="31"||i.k==="39"?0:Ii(i.x,i.z);function zd(i,t,e,n){let s=new pr,r=new dn(48,innerWidth/innerHeight,.3,4200),o=new Mr("#fff5de","#a8adc6",2.02),a=new Qi("#fff2ce",2.16),c=new Qi("#9bc8ec",.74);c.position.set(8,5,-10);let l=new Ta("#fff4cc",22,18,1.7),f={sky:{value:new Tt},rim:{value:new Tt},tt:{value:0},night:{value:0}},h=new ee(new vr(760,36,18),new qe({side:tn,depthWrite:!1,depthTest:!1,uniforms:f,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,rim;uniform float tt,night;void main(){vec3 d=normalize(dir);float h=clamp(d.y*1.39,.0,1.);vec3 col=mix(rim,sky,pow(h,.59));float u=clamp(dot(d,normalize(vec3(-.38,.322,-.89))),0.,1.);col+=vec3(1.,.72,.4)*pow(u,18.)*.42*(1.-night);col+=vec3(1.3,1.21,.93)*smoothstep(.99924,.99939,u)*(1.-night*.39);vec2 sp=d.xz/(.19+max(0.,d.y))*60.;float st=fract(sin(dot(floor(sp),vec2(43.72,18.03)))*638.14);col+=night*step(.987,st)*(1.-smoothstep(.03,.135,length(fract(sp)-.5)))*smoothstep(.07,.4,h)*(.61+.37*sin(st*374.+tt));gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}));h.renderOrder=-500,s.add(a,a.target,o,c,l,h),s.fog=new ga("#e8d39a",.0038);let u=Fd(s),p=new Map,m=vt("#table"),v=vt("#tags"),g=vt("#distant"),d=vt("#callout"),b=vt("#calloutWhere"),S=vt("#calloutWhat"),y=vt("#calloutOpen"),E=0,w=0,x=Ps(),T="01",M=null,_=null,I="",R=ru(),P=0,U=0,D=null,N=null,Z=!1,H=!1,et=0,W="",J=!1,rt=new Map,St=0,X=0,ot=0,ft=!0,ut=innerWidth<740?3:4,Lt=new Map,Ot=new Map;function It(){v.replaceChildren();for(let F of We){let it=document.createElement("button");it.className="pin simple zone-pin",it.dataset.zonePin=F,it.setAttribute("aria-label",K.centers[F][3]),it.innerHTML="<span>"+K.centers[F][3]+"</span>",it.onclick=pt=>{pt.stopPropagation(),Ht(F,!0)},v.append(it),Ot.set(F,it)}for(let F of Xe){if(F.statue)continue;let it=document.createElement("button"),pt=We.includes(F.k);it.className="pin"+(pt?"":" detail"),it.dataset.pin=F.k,it.innerHTML="<small>"+F.c.where+"</small><span>"+F.c.what+"</span>",it.onclick=Vt=>{Vt.stopPropagation(),re(F,!0)},v.append(it),Lt.set(F.k,it)}}It();function ue(F){i.shadowMap.enabled=F,i.shadowMap.type=Ea,a.castShadow=F,Object.assign(a.shadow.camera,{near:1,far:340,left:-55,right:55,top:55,bottom:-55}),a.shadow.camera.updateProjectionMatrix(),a.shadow.mapSize.set(1024,1024),a.shadow.bias=-38e-5,a.shadow.normalBias=.08}function Ft(){p.clear(),D=null,Z=!1,m.classList.remove("hand")}function ae(F){M=F,et=0,W="",z(F),e.dirty=!0}function z(F){if(F?.statue&&(F=null),_=F||null,!F){d.hidden=!0,I="",e.active=null;return}e.active=F.k,I!==F.k&&(I=F.k,b.textContent=F.c.where,S.textContent=F.c.what,y.setAttribute("aria-label",F.c.label+"，看日记")),d.hidden=!1}function rn(F){if(F.k==="01")return Ps();let it=innerWidth/innerHeight,pt=it<1,Vt=2*Ja((pt?54:46)*Za/360),Ut=F.rx*2.22/(Vt*it),he=(F.rz*1.3+F.h*.91)/(Vt*.75);return Fe(an(pt?64:48,Ut+F.rz*.42,he),Is(),pt?125:100)}function re(F,it=!1){if(!(!F||F.statue)){if(it){Ht(F.k);return}H=!1,ae(F),t.forceFilm(F.k)}}function Ht(F,it=!0){let pt=Ri[F];!pt||pt.statue&&it&&!location.search.includes("bench")||(Ft(),H=!1,E=pt.x,w=pt.z,x=rn(pt),ae(it&&!pt.statue?pt:null),T=pt.district,me(),t.forceFilm(F))}function Nt(){Ft(),H=!0,ae(null),E=0,w=8,x=R=ru(),e.dirty=!0}function me(){n.position(E/Qt+2040,w/Qt+1520,T),n.zone(T)}function Pt(F,it,pt){let Vt=Bd(pt),Ut=2*Ja((innerWidth<innerHeight?54:46)*Za/360)/innerHeight,he=(innerHeight*.5-it)*Ut,ne=an(.3,nu(Vt)-he*Od(Vt));return[(F-innerWidth*.5)*Ut*pt*nu(Vt)/ne,-pt*he/ne]}function L(){x=Fe(x,Is(),R);let F=Fe((1-x/R)*3.8);E=Fe(E,-251*F,251*F),w=Fe(w,8-193*F,8+199*F)}function A(){let[F,it=F]=p.values();return F?{x:(F.x+it.x)*.5,y:(F.y+it.y)*.5,gap:is(F.x-it.x,F.y-it.y),r:x,cx:E,cz:w}:null}function G(F){F.button!==0||F.target.closest("button:not(.pin)")||p.size>=2||(N=F.target.closest("button.pin"),m.setPointerCapture(F.pointerId),p.set(F.pointerId,{x:F.clientX,y:F.clientY}),p.size===2&&(Z=!0),D=A())}function $(F){let it=p.get(F.pointerId);if(!it||!D)return;it.x=F.clientX,it.y=F.clientY;let pt=A();if(!Z&&is(pt.x-D.x,pt.y-D.y)<4)return;Z=!0,H=!0,m.classList.add("hand");let Vt=Pt(D.x,D.y,D.r);D.gap>5&&(x=Fe(D.r*D.gap/an(pt.gap,6),Is(),R));let Ut=Pt(pt.x,pt.y,x);E=D.cx+Vt[0]-Ut[0],w=D.cz+Vt[1]-Ut[1],L(),e.dirty=!0}function tt(F,it){let pt=new Aa;pt.setFromCamera({x:2*F/innerWidth-1,y:1-2*it/innerHeight},r);let Vt=Xe.filter(te=>!te.statue&&te.root?.visible&&te.root.children[0]).map(te=>te.root.children[0]),Ut=pt.intersectObjects(Vt,!1)[0];if(Ut){let te=Xe.find(ze=>ze.root===Ut.object.parent);if(te&&!te.statue)return te}let he=null,ne=x>180?23:44;for(let te of Xe){if(te.statue||!te.enabled||(ve.set(te.x,ss(te)+te.h*.42,te.z).project(r),ve.z>1||ve.z<-1))continue;let ze=(ve.x*.5+.5)*innerWidth,kt=(-.5*ve.y+.5)*innerHeight,st=is(ze-F,kt-it);st<ne&&(ne=st,he=te)}return he}function j(F){if(!p.delete(F.pointerId)||(D=A(),p.size))return;let it=!Z&&F.type==="pointerup";if(Z=!1,m.classList.remove("hand"),!it)return;if(N){N.click(),N=null;return}let pt=tt(F.clientX,F.clientY);if(!pt){H=!1,ae(null);return}if(_===pt&&!d.hidden){n.read(pt.k);return}_===pt||pt.camRange<an(pt.r*.96,7)&&x<115?re(pt):Ht(pt.k)}let _t=!1;y.addEventListener("pointerdown",()=>{_t=!0,et=0,W=""});for(let F of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(F,()=>{_t=!1});y.onclick=F=>{F.stopPropagation(),_&&n.read(_.k)};function ht(){if(innerWidth===P&&innerHeight===U)return;let F=x>=R-.05,it=P<U?91:68,pt=P&&M?.k==="01"&&!H;P=innerWidth,U=innerHeight,R=ru(),F?x=R:pt?x*=Ps()/it:!H&&M&&(x=rn(M)),L()}function xt(){let F=innerWidth,it=innerHeight;r.aspect=F/it,r.fov=F<it?54:46,r.updateProjectionMatrix(),vt("#reduce").disabled=x>=R-.05,vt("#enlarge").disabled=x<=Is()+.05;let pt=Bd(x),Vt=Fe((x-32)/133),Ut=Ri["01"],he=M||Xe.find(zt=>is(zt.x-E,zt.z-w)<zt.r*.86),ne=an(0,Ii(E,w));if(he){let zt=he,on=is(zt.x-E,zt.z-w),Tn=Fe(1-an(0,on-zt.r*.43)/an(zt.r,.1))*Fe((170-x)/38),je=zt.k==="01"?(F<it?.63:.66)+.123*Fe((Ps()*.75-x)/(Ps()*.75-Is())):zt.k==="918"?.39:.34;ne+=Tn*(ss(zt)-ne+zt.h*je)}ne*=Fe((350-x)/145);let te=x*Od(pt),ze=x*nu(pt),kt=an(Ii(E,w+te)+1.6,ne+ze+(1-Vt)*1.5),st=ne+.8+(1-Vt)*2.2;r.position.set(E,kt,w+te),r.lookAt(E,st,w),r.updateMatrixWorld(),h.position.copy(r.position);let Wt=Fe(x*.95,32,135);Math.abs(a.shadow.camera.right-Wt)>6&&(Object.assign(a.shadow.camera,{left:-Wt,right:Wt,top:Wt,bottom:-Wt}),a.shadow.camera.updateProjectionMatrix()),a.position.set(E-42,ne+78,w+38),a.target.position.set(E,ne,w),l.position.set(E+1.5,ne+4,w+2.8)}let Jt=new Tt,at=new Tt("#fffaff"),bt=!1;function Bt(F,it,pt){let Vt=zn[it.id],Ut=zn[it.second],he=Wt=>Vt[Wt]*(1-it.blend)+Ut[Wt]*it.blend,ne=bt&&!e.pause?1-Math.exp(-pt*3.8):1;bt=!0;let te=(Wt,zt)=>Wt+(zt-Wt)*ne,ze=Fe((x-32)/133),kt=he("dark")*(1-ze*.62);f.tt.value=F,f.night.value=te(f.night.value,kt),f.sky.value.lerp(Es(it,"sky",Jt),ne),f.rim.value.lerp(Es(it,"rim",Jt),ne),s.fog.color.lerp(Es(it,"mist",Jt),ne);let st=(.0042+.0014*kt+(it.id==="07"?.0012:0))*(1-ze*.74)*iu(1,140/x);s.fog.density=te(s.fog.density,st),a.color.lerp(Es(it,"sun",Jt),ne),l.color.lerp(Es(it,"light",Jt),ne),a.intensity=te(a.intensity,he("power")),o.intensity=te(o.intensity,he("fill")),l.intensity=te(l.intensity,10+kt*20),o.color.lerp(Es(it,"sun",Jt).lerp(at,.45),ne),c.intensity=te(c.intensity,.78+.52*kt)}function Gt(F){if(g.hidden=!F,!F)return;let it=innerWidth,pt=innerHeight;for(let Vt of Xe){let Ut=rt.get(Vt);if(!Vt.enabled){Ut&&(Ut.hidden=!0);continue}ve.set(Vt.x,ss(Vt)+Vt.h*.43,Vt.z);let he=an(1,-ve.clone().applyMatrix4(r.matrixWorldInverse).z);ve.project(r);let ne=pt*K.layout[Vt.k][2]*Qt*Oh(Vt.k)/(2*Ja(r.fov*Za/360)*he),te=(1+ve.x)*.5*it-ne/2,ze=(1-ve.y)*.5*pt-ne/2;if(ve.z>1||ve.z<-1||te>it||ze>pt||te<-ne||ze<-ne){Ut&&(Ut.hidden=!0);continue}Ut||(Ut=new Image,Ut.alt="",Ut.draggable=!1,Ut.decoding="async",Ut.src="map/"+Vt.k+".webp",g.append(Ut),rt.set(Vt,Ut)),Ut.hidden=!1;let kt="width:"+ne.toFixed(1)+"px;transform:translate3d("+te.toFixed(1)+"px,"+ze.toFixed(1)+"px,0);z-index:"+Math.round(310+Vt.z);Ut._pose!==kt&&(Ut.style.cssText=kt,Ut._pose=kt)}}function wt(){let F=innerWidth,it=innerHeight,pt=F<=740,Vt=vt("#sides").hidden,Ut=Vt?pt?65:78:pt?112:132,he=it<=510?14:pt?53:45;if(x>su){for(let[,Tn]of Lt)Tn.hidden=!0;let kt=[],st=it<=510||F<=360,Wt=st?12:14,zt=2*Wt+4,on=it<=510?Vt?57:107:Ut;for(let[Tn,je]of Ot){let[Fr,C,,k]=K.centers[Tn],q=Tn==="09"&&st?"AI 工作室":k;je.firstElementChild.textContent!==q&&(je.firstElementChild.textContent=q),ve.set(kn(Fr),7,Vn(C)).project(r);let Y=(ve.x*.5+.5)*F,V=(.5-ve.y*.5)*it;if(ve.z>1||ve.z<-1||Y<4||Y>F-4||V<on-Wt||V>it-4){je.hidden=!0;continue}je.hidden=!1,je._narrow!==st&&(je._narrow=st,je._bw=Math.ceil(je.offsetWidth*.5)+2);let lt=je._bw,mt=null;for(let[Et,Ct]of[[0,0],[-9,0],[9,0],[0,zt],[0,-zt],[0,zt*2],[0,-zt*2]]){let Xt=Fe(Y+Et,lt+4,F-lt-4),Zt=Fe(V+Ct,on+Wt,it-Wt-4);if(!kt.some(At=>Math.abs(At.x-Xt)<At.bw+lt&&Math.abs(At.y-Zt)<zt-1)){mt={x:Xt,y:Zt,bw:lt};break}}if(!mt){je.hidden=!0;continue}kt.push(mt),je.style.left=mt.x+"px",je.style.top=mt.y+Wt+"px"}return}if(_&&!d.hidden){let kt=_,st=kt.k==="01"&&K.birthday;if(d.classList.toggle("cake-note",!!st),ve.set(kt.x,ss(kt)+(st?.78:kt.h+.65),kt.z+(st?kt.r*.91:0)).project(r),ve.z>1||ve.z<-1)d.style.visibility="hidden";else{let Wt=d.offsetHeight||98,zt=Fe((ve.x*.5+.5)*F,106,F-106),on=Fe((-.5*ve.y+.5)*it+(st?Wt+21:0),Ut+Wt+12,it-he);d.style.visibility="visible",d.style.left=zt+"px",d.style.top=on+"px"}}for(let[,kt]of Ot)kt.hidden=!0;let ne=Dh()?[Dh()]:[];if(_&&!d.hidden){let kt=parseFloat(d.style.left)||0,st=parseFloat(d.style.top)||0;ne.push([kt,st-48,110,54])}let te=Xe.slice().sort((kt,st)=>{let Wt=We.includes(kt.k)?0:1,zt=We.includes(st.k)?0:1;return Wt!==zt?Wt-zt:kt.camRange-st.camRange}),ze=x<36?x*1.9:an(145,x*2.5);for(let kt of te){let st=Lt.get(kt.k);if(!st)continue;if(J&&kt.camRange<x*.63||!kt.enabled||$t(kt)||kt.k==="01"&&K.birthday&&kt.camRange<21||e.reading||_===kt||kt.camRange>ze){st.hidden=!0;continue}if(ve.set(kt.x,ss(kt)+kt.h+.55,kt.z).project(r),ve.z>1||ve.z<-1){st.hidden=!0;continue}let Wt=(ve.x*.5+.5)*F,zt=(-.5*ve.y+.5)*it,on=pt?60:72,Tn=22;if(J&&Math.abs(Wt-F/2)<F*.34||Wt<on||Wt>F-on||zt<Ut+34||zt>it-he){st.hidden=!0;continue}if(ne.some(([je,Fr,C,k])=>Math.abs(Wt-je)<on+C&&Math.abs(zt-Fr)<Tn+k)){st.hidden=!0;continue}ne.push([Wt,zt,on,Tn]),st.hidden=!1,st.style.left=Wt+"px",st.style.top=zt+"px"}}function ce(F){F.pending||F.root||F.failed||(St++,F.pending=!0,Dd(F).then(it=>{if(Object.assign(F,it),!e.walking){Xa(F);return}s.add(F.root),e.dirty=!0}).catch(it=>{F.failed=!0,console.error("3D模型",F.k,it)}).finally(()=>{St--,F.pending=!1}))}function $t(F){let it=Ri[918];return F.k==="98"&&it.camRange<14&&x<112}let Se=new oe,B=new _s,dt=new Zn;function Q(F){if(F===M||F.camRange<F.r+12)return!0;let it=ss(F),pt=5+x*.075;return dt.min.set(F.x-F.rx-pt,it-3,F.z-F.rz-pt),dt.max.set(F.x+F.rx+pt,it+F.h+6,F.z+F.rz+pt),B.intersectsBox(dt)}function nt(F){B.setFromProjectionMatrix(Se.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse));let it=x>su,pt=it?175:Math.max(155,x*1.5),Vt=null,Ut=1;for(let st of Xe){st.camRange=is(st.x-E,st.z-w);let Wt=We.includes(st.k)?22:0;if(st.score=st.camRange-(M===st?180:0)-(st.district===T?12:0)-Wt,st.enabled=Q(st),!st.enabled||st.statue)continue;let zt=is((st.x-E)/an(6,st.rx*.96),(st.z-w)/an(6,st.rz*.96));zt<Ut&&(Ut=zt,Vt=st)}let he=x<=(innerWidth<innerHeight?62:42);if(H&&!e.reading&&vt("#drawer").hidden){let st=x<120?Vt:null;st!==M&&ae(st)}J!==he&&(J=he,W="",et=0,M&&z(M));let ne=M&&M.root&&vt("#guide").hidden&&vt("#drawer").hidden&&!e.reading;if(!he||!ne||Z||_t?(W="",et=0):W!==M.k&&(W=M.k,et=performance.now()+3e3),M&&(it||et&&performance.now()>=et?d.hidden=!0:d.hidden&&!Z&&z(M)),M&&x<128){let st=M,Wt=ss(st)+st.h*.46;for(let zt of Xe){if(!zt.enabled||zt===st||zt.z<=st.z+1||zt.z-zt.rz>=r.position.z)continue;if(st.district==="03"&&zt.district!=="03"){zt.enabled=!1;continue}let on=Fe((zt.z-st.z)/an(.1,r.position.z-st.z)),Tn=st.x+(r.position.x-st.x)*on;Math.abs(zt.x-Tn)<zt.rx+st.rx*.32&&ss(zt)+zt.h>Wt+(r.position.y-Wt)*on-st.h*.34&&(zt.enabled=!1)}}let te=it?[]:Xe.filter(st=>st.enabled).sort((st,Wt)=>st.score-Wt.score),ze=new Set(te),kt=0;for(let st of te)!st.root&&!st.failed&&(kt++,St<ut&&ce(st));e.capture||Fa(te.length,kt),za(F,e),t.select(st=>{let Wt=Ri[st];return!it&&ze.has(Wt)&&Wt.camRange<(K.gigs[st]?135:85)});for(let st of Xe){if(!st.root)continue;if(ze.has(st))st.outSince=null;else if(st.outSince??(st.outSince=performance.now()),st.camRange>pt||performance.now()-st.outSince>4e3){Xa(st);continue}if(st.root.visible=ze.has(st)&&!$t(st),!st.root.visible)continue;st.root.children[0].castShadow=st.camRange<x*.85+st.r,(K.gigs[st.k]||st.k==="916")&&t.apply(st,null);let Wt=Fe(innerHeight*st.r*1.45/(st.r+st.camRange+4),34,1200);ka(st,F,e,{active:st===_,pixels:Wt,day:e.day,printAge:e.printAt==null?null:an(0,F-e.printAt)})}Gt(it),ft&&(Ri[ft]?.root||Ri[ft]?.failed||M?.root)&&(ft=!1,document.body.classList.remove("arriving"))}function Mt(F,it){let pt=iu(.083,an(0,(it-ot)*.001||.016));ot=it,ht(),xt();let Vt=d_(E,w);Vt.id!==T&&(T=Vt.id,me()),n.position(E/Qt+2040,w/Qt+1520,T),Bt(F,Vt,pt),u.tick(E,w,x,T,F),nt(F);let Ut=Ri["01"];if(Ut.root?.visible&&T==="01"&&Ut.camRange<iu(35,x*.72)&&x<=Ps()*1.391){let he=Ii(Ut.x,Ut.z)+Ut.h+.18;ve.set(Ut.x,he,Ut.z).project(r);let ne=innerWidth*(.5+ve.x*.5),te=innerHeight*(.5-ve.y*.5);ve.set(Ut.x+Ut.rx*.408,he,Ut.z).project(r),Na(ne,te,Math.abs((ve.x+1)*innerWidth-2*ne),e,F,Ps()/x)}else ts();wt(),i.render(s,r),X++}function yt(F="01"){bt=!1,ue(!location.search.includes("bench")),ft=Ri[F]?.root?null:F,document.body.classList.toggle("arriving",!!ft),Ht(F,!0)}function Kt(){Ft(),ue(!1),document.body.classList.remove("arriving"),z(null),g.hidden=!0;for(let[,F]of Ot)F.hidden=!0;for(let F of Xe)Xa(F);return{x:E/Qt+2040,y:w/Qt+1520,k:_?.k}}function Ue(F,it=innerWidth/2,pt=innerHeight/2){M&&J&&(W=M.k,et=performance.now()+3e3,z(M));let Vt=Pt(it,pt,x);x=Fe(x/F,Is(),R);let Ut=Pt(it,pt,x);E+=Vt[0]-Ut[0],w+=Vt[1]-Ut[1],is(Vt[0]-Ut[0],Vt[1]-Ut[1])>1&&(H=!0),L(),e.dirty=!0}function Ke(){return{camX:E,camZ:w,radius:x,minRadius:Is(),maxRadius:R,zone:T,here:_?.k,pending:St,draws:X,representation:x>su?"mini":"street",screens:Xe.filter(F=>F.linked&&F.root?.visible).map(F=>[F.k,F.linked.video.dataset.film]),models:Xe.filter(F=>F.root?.visible).map(F=>F.k),failed:Xe.filter(F=>F.failed).map(F=>F.k),triangles:i.info.render.triangles}}return{enter:yt,stop:Kt,tick:Mt,visit:Ht,overview:Nt,log:Ke,press:G,drag:$,end:j,resetControls:Ft,zoom:Ue,roam(F,it){E=kn(F),w=Vn(it),H=!0,ae(null),Ft(),L()}}}var{PI:$a,sin:kd,cos:aM}=Math;function Vd(i){let t=vt("#weather"),e=t.getContext("2d"),n=vt("#arrival"),s="01",r="",o=0,a=19,c=null,l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,f=Array.from({length:78},()=>[l(),l(),l(),l()]);function h(p,m=!0){if(!p)return;if(p===r){document.body.classList.toggle("night",zn[p].dark);return}s=p;let v=zn[p];document.body.dataset.zone=p,document.body.classList.toggle("night",v.dark),document.body.style.setProperty("--glint",v.light),document.body.style.setProperty("--region",v.accent),m&&r&&!i.reading&&!i.capture&&(n.hidden=!1,n.innerHTML="<small>"+p+"　"+v.name+"</small><b>"+v.subtitle+"</b>",n.getAnimations?.().forEach(g=>g.cancel()),i.pause||n.animate?.([{opacity:0,transform:"translate(-50%,5px)"},{opacity:1,offset:.13,transform:"translate(-50%,0)"},{opacity:1,offset:.75},{opacity:0}],{duration:2080,fill:"forwards"}),clearTimeout(o),o=setTimeout(()=>{n.hidden=!0},2070)),r=p}function u(p,m,v,g,d,b){if(i.capture)return;let S=innerWidth,y=innerHeight,E=Math.min(window.devicePixelRatio||1,1.25);if((t.width!==Math.round(S*E)||t.height!==Math.round(y*E))&&(t.width=Math.round(S*E),t.height=Math.round(y*E),e.setTransform(E,0,0,E,0,0)),e.clearRect(0,0,S,y),b||!i.awake||i.awake!==s)return;let w=d?{id:s,second:s,blend:0}:As(v,g),x=zn[s],T=d?.19:.26,M=(R,P)=>{if(!P)return;let U=e.createRadialGradient(S*.478,y*.41,Math.min(S,y)*.18,S*.49,y*.441,Math.max(S,y)*.723),D={"01":"#ff9834","02":"#78a945","03":"#1689a8","04":"#120530","06":"#2d939e","07":"#7761b7","08":"#e76928","09":"#5eabb8"}[R];U.addColorStop(0,D+"00"),U.addColorStop(.6,D+(zn[R].dark?"49":"14")),U.addColorStop(1,D+(zn[R].dark?"d6":"66")),e.globalAlpha=P*T,e.fillStyle=U,e.fillRect(0,0,S,y)};if(M(w.id,1-w.blend),M(w.second,w.blend),["01","02","08"].includes(s)){let R=e.createRadialGradient(S*.017,y*.133,0,S*.017,y*.133,S*.81);R.addColorStop(0,s==="08"?"#ffa34661":"#ffeca863"),R.addColorStop(1,"#fff8b500"),e.globalAlpha=.21,e.fillStyle=R,e.fillRect(0,0,S,y)}if(s==="04"){e.globalCompositeOperation="lighter";for(let R=0;R<4;R++){let P=S*(R%2?.88:.09),U=y*.66,D=S*(.49+.55*kd(p*.492+R*2.8)),N=e.createLinearGradient(P,U,D,0);N.addColorStop(0,"#eebcfe00"),N.addColorStop(.62,R%2?"#9568fd44":"#61a7fb49"),N.addColorStop(1,"#869cff00"),e.globalAlpha=.27,e.fillStyle=N,e.beginPath(),e.moveTo(P,U),e.lineTo(D-S*.11,0),e.lineTo(D+S*.11,0),e.fill()}e.globalCompositeOperation="source-over"}let _=s==="06"&&g>2385||s==="03"&&Math.hypot(v-3486,g-902)<325,I=s==="02";for(let R=0;R<(s==="04"||_?68:s==="09"?28:32);R++){let[P,U,D,N]=f[R],Z=s==="04"||s==="08"||s==="01",H=(U+p*(.033+.057*D)*(Z?-1:I||_?1:.39)+1e3)%1,W=(P+.027*kd(p*(D+.53)+N*14)+1)%1*S,J=H*y;if(e.globalAlpha=(.2+.47*D)*Math.min(1,H*6,(1-H)*6),e.fillStyle=_?"#ffffff":I?R%3?"#fff4fa":"#ff93ae":R%2?x.light:"#fffbee",s==="09"){e.fillStyle=R%4?"#79fcff":"#ff9946";let rt=Math.round(W/49)*49+.5;e.fillRect(rt,J,1.215,4+D*11),e.fillRect(rt-1.04,J+3.77+D*11,3.29,3.226)}else if(s==="07")e.strokeStyle="#fff4f4",e.lineWidth=.82,e.beginPath(),e.arc(W,J,1+8*D,0,2*$a),e.stroke();else{e.beginPath();let rt=I?2+3*D:_?1+D*1.55:1+1.29*D;e.ellipse(W,J,rt,I?rt*.537:rt,p*.745+P*5,0,2*$a),e.fill()}}if(e.globalAlpha=1,!d){let P=function(U,D){let N=U.length-1;for(let Z=0;Z<N;Z+=3.8){let H=(Z+p*1.963)%N,et=Math.floor(H),W=H-et,J=((1-W)*U[et][0]+W*U[et+1][0]-v)*R+S*.5,rt=((1-W)*U[et][1]+W*U[et+1][1]-g)*R+y*.5;J<0||J>S||rt<0||rt>y||(e.fillStyle=D,e.globalAlpha=.66,e.beginPath(),e.arc(J,rt,3.46,0,2*$a),e.fill(),e.fillStyle="#ffffeb",e.globalAlpha=1,e.beginPath(),e.arc(J,rt,1.682,0,2*$a),e.fill())}},R=i.scale;for(let[U,D,N]of K.land.trails)s===U&&P(D,N);if(s==="09")for(let[U,D]of K.land.wires)P(U,D)}}return{update:h,paint:u}}var Hd=[[964,1881],[1097,1758],[1162,1567],[1112,1333],[1222,1162],[1517,1108],[1753,1123],[1947,1123],[2210,1140],[2426,1158],[2640,1169],[2848,1281],[2889,1455],[2813,1683],[2691,1864],[2403,1942],[2145,1950],[1898,1946],[1646,1924],[1466,1857],[1426,1701],[1439,1485],[1376,1321]];function Gd(i){let t=new Oe,e=48*Math.PI/180;t.position.z=-1490,t.rotation.x=e-Math.PI/2,i.add(t);let n=Hd.map(([h,u])=>Rt(h,-u,0)),s=new _a(n,!1,"catmullrom",.5);s.arcLengthDivisions=1700;let r=new Array(1251),o=[0],a=new Be(t,66),c=[];for(let h=0;h<=1250;h++){let u=s.getPoint(h/1250);u.y/=Math.sin(e),u.z=10,r[h]=u,h&&o.push(o[h-1]+u.distanceTo(r[h-1]))}let l=o[1250];for(let h=0;h<3;h++)c.push(wn(t,"#352320",86,43,.47,!1));function f(h){let u=0,p=o.length-1;for(;u<p-1;){let m=u+p>>1;o[m]<h?u=m:p=m}return r[u].clone().lerp(r[p],(h-o[u])/(o[p]-o[u]))}return h=>{let u=(h*78+l*.497)%(2*l),p=u<l,m=90+(l-180)*(1-Math.abs(1-u/l));a.clear();for(let v=0;v<3;v++){let g=m+(v-1)*53.5,d=f(g-14),b=f(g+14),S=d.clone().lerp(b,.5),y=b.sub(d).normalize(),E=Rt(-y.y,y.x,0),w=Math.atan2(y.y,y.x),x=new en().setFromAxisAngle(hi,w),T=(_,I,R)=>S.clone().addScaledVector(y,_).addScaledVector(E,I).addScaledVector(hi,R),M=(_,I,R,P,U,D=!1)=>a.box(T(_,I,R),P,U,x,D);c[v].position.copy(T(2,-4,-6)),c[v].rotation.z=w,M(0,0,4,[43,19,5],"#35323b"),M(0,0,10,[48,21.5,13],"#d55032"),M(0,0,16,[48.5,22,3],"#ffbd87"),M(0,0,19,[45,20.5,4.2],"#fff1d5");for(let _ of[-1,1]){for(let I of[-1,0,1])M(13*I,_*10.84,11,[9,1.1,5.8],v===1?"#f9cc82":"#283943",!0);for(let I of[-1,1])a.rod(T(14*I,_*10,3.8),T(14*I,_*11.6,3.8),3.68,"#312833");v!==1&&M((v-1)*24.2,_*5.1,8,[1.3,3,3],p===(v===2)?"#fffbe6":"#ff906c",!0)}v!==2&&a.rod(T(22,0,6),f(g+32).addScaledVector(hi,6),1.97,"#14162d")}a.commit()}}var ja=window.ARCHIVE,m_=ja.layout,Qa=ja.chapters,Ka=()=>innerWidth<=740;function g_(i,t){let e=new Uint8Array(i),n=new DataView(e.buffer);if(n.getUint32(0,!0)!==1179937895||n.getUint32(8,!0)!==e.length)throw Error("GLB header");let s=n.getUint32(12,!0),r=s+28,o=JSON.parse(new TextDecoder().decode(e.subarray(20,s+20))),a=o.accessors,c=o.bufferViews,l=v=>r+(c[a[v].bufferView].byteOffset||0)+(a[v].byteOffset||0),f=new Int16Array(e.buffer,l(0),a[0].count*4),h=new Uint16Array(e.buffer,l(1),a[1].count*2),u=a[2].componentType===5123?Uint16Array:Uint32Array,p=new Me;p.setAttribute("position",new Ti(new Ms(f,4),3,0,!0)),p.setAttribute("uv",new Re(h,2,!0)),p.setIndex(new Re(new u(e.buffer,l(2),a[2].count),1));let m=new ee(p,new Ie({map:t,side:de,alphaTest:.29}));return m.frustumCulled=!1,m}var v_=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});function x_(i,t){let e=(Qa[t].screens||Qa[t].motion.windows).map(([s,r,o,a])=>{let c=document.createElement("canvas");return c.width=464,c.height=261,c.className="opening",c.dataset.screen=t,c.style.transform="matrix("+[r[0]-s[0],r[1]-s[1],a[0]-s[0],a[1]-s[1],s[0]*100,s[1]*100].join(",")+")",i.append(c),c.getContext("2d",{alpha:!1})}),n=-1;return{draw(s,r){if(!(!s||s.readyState<2||s.currentTime===n)){n=s.currentTime;for(let o of e)o.drawImage(s,...r||[0,0,s.videoWidth,s.videoHeight],0,0,o.canvas.width,o.canvas.height),o.canvas.style.visibility="visible"}},hide(){n=-1;for(let s of e)s.canvas.style.visibility="hidden"}}}function Wd(i,t,e,n){let s=null,r,o,a,c={},l=new Set,f=[],h=typeof URLSearchParams<"u"&&new URLSearchParams(location.search).has("flat"),u=0,p=0,m=n,v=nd(m),g=!!m.noMedia||document.readyState==="complete";g||window.addEventListener("load",()=>requestAnimationFrame(()=>{g=!0,m.dirty=!0,w()}),{once:!0});function d(){s&&(s.setPixelRatio(Math.min(window.devicePixelRatio||1,Ka()?1.82:1.55)),s.setSize(innerWidth,innerHeight,!0))}function b(){s=null,document.body.classList.add("flat");for(let R of Object.values(c))R.el.classList.remove("live");i.hidden=!0}try{if(h)b();else{s=new ma({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),r=new pr,ja.railway&&(a=Gd(r)),r.add(new Mr(16774623,11120841,1.52));let R=new Qi(16775142,2.415);R.position.set(-3,5,6),r.add(R);let P=new Qi(13295615,.714);P.position.set(3,2,-4),r.add(P),o=new dr(0,1,1,0,.1,18e3),o.position.z=8e3,i.addEventListener("webglcontextlost",U=>{U.preventDefault(),b()}),d()}}catch(R){console.warn("使用图像浏览",R),b()}for(let[R,[P,U,D]]of Object.entries(m_)){let N=document.createElement("div");N.className="exhibit",N.dataset.model=R,N.style.cssText="width:"+D+"px;height:"+D+"px;left:"+(P-D/2)+"px;top:"+(U-D/2)+"px",t.append(N);let Z=document.createElement("div");Z.className="projection",Z.dataset.for=R,e.append(Z),c[R]={k:R,x:P,y:U,size:D,el:N,holder:Z,visible:!1}}let S=Ka()?2:3,y=R=>!m.walking&&R.visible&&(!m.cast||m.cast.includes(R.k))&&(m.capture||R.k===m.active||Qa[R.k].section===m.awake&&(R.pixels>=(Ka()?135:148)||["01","03","04","06","07","09"].includes(R.k)&&R.pixels>72));function E(){if(m.capture)return;let R=m.walking?0:Ka()?7:15,P=Object.values(c).filter(D=>D.group),U=P.filter(D=>m.walking||!D.visible||!y(D)&&D.k!==m.active).sort((D,N)=>D.stamp-N.stamp);for(let D=0;D<P.length-R&&D<U.length;D++){let N=U[D];N.motion?.setVideo?.(null),N.linked=null,N.el.classList.remove("live"),r.remove(N.group);let Z=new Set;N.group.traverse(H=>{H.isSprite!==!0&&H.geometry?.dispose(),H.isInstancedMesh&&H.dispose(),H.material?.map&&Z.add(H.material.map),H.material?.dispose()});for(let H of Z)H.dispose();N.group=N.motion=N.pose=N.texture=N.geometry=null}}function w(){if(!(!g||!s||m.walking||m.moving&&!m.capture))for(;f.length&&l.size<S;){let R=f.shift(),P=c[R];if(!P||P.motion||!P.visible||l.has(R)||P.failed)continue;l.add(R);let U=document.createElement("script");U.async=!0,U.src="map/"+R+".js",U.onload=()=>U.remove(),U.onerror=()=>{P.failed=!0,U.remove(),l.delete(R),w()},document.head.append(U)}}window.__loadPlace=async(R,P,U)=>{let D=c[R],N=Qa[R];try{if(!s||!y(D))return;let[Z,H]=await Promise.all([v_(U),go(P)]);if(!s||!y(D)&&!m.capture)return;let et=new Ge(Z);et.colorSpace=Ae,et.flipY=!1,et.needsUpdate=!0,et.anisotropy=Math.min(3,s.capabilities.getMaxAnisotropy());let W=new Oe;W.position.set(D.x,-D.y,0),D.stamp=performance.now(),W.scale.setScalar(D.size);let J=new ee(new _n(1,1),new Ie({map:et,alphaTest:.13,side:de}));J.position.z=-.94,J.scale.y=-1,J.frustumCulled=!1,W.add(J),D.geometry=g_(H,et),W.add(D.geometry);let rt=new Oe,St=new Oe;rt.scale.setScalar(1/N.motion.scale),St.matrixAutoUpdate=!1,St.matrix.set(...N.motion.matrix.flat()),W.add(rt),rt.add(St),D.motion=Ga(St,R,N),D.texture=et,D.group=W,r.add(W),p++,D.el.classList.add("live"),m.dirty=!0}catch(Z){D.failed=!0,console.error("展品加载失败",R,Z)}finally{l.delete(R),E(),w()}};function x(){let{scale:R,cx:P,cy:U}=m,D=innerWidth,N=innerHeight,Z=c[m.reading];Z&&D>=955&&(R=Math.max(.1,Math.min((D-540)/Z.size,(N-115)/Z.size)),P=Z.x+253/R,U=Z.y-13/R);let H=D/2-P*R,et=N/2-U*R;t.style.transform="matrix("+R+",0,0,"+R+","+H+","+et+")",s&&(o.left=-H/R,o.right=(D-H)/R,o.top=et/R,o.bottom=(et-N)/R,o.updateProjectionMatrix());for(let J of Object.values(c)){let rt=J.x*R+H,St=J.y*R+et,X=J.size*R;J.px=rt,J.py=St,J.pixels=X,J.visible=rt+X*.51>0&&St+X*.5>0&&rt-X*.51<D&&St-X*.5<N,!J.preview&&rt+X*.6>-65&&St+X*.6>-65&&rt-X*.6<D+65&&St-X*.6<N+65&&(J.el.style.backgroundImage='url("map/'+J.k+'.webp")',J.preview=!0),J.holder.style.transform="matrix("+X/100+",0,0,"+X/100+","+(rt-X*.5)+","+(St-X*.5)+")",J.group&&(J.group.visible=J.visible)}f.length=0;let W=Object.values(c).filter(J=>J.visible).sort((J,rt)=>{let St=X=>X.k===m.active?-1:Math.hypot(X.px-D/2,X.py-N/2)/(X.k==="06"?1.7:1);return St(J)-St(rt)});for(let J of W)y(J)&&(J.stamp=performance.now(),J.motion||f.push(J.k));m.moving||E(),w()}function T(R){if(!(!g||m.walking)){if(!m.capture){let P=0,U=0;if(s)for(let D in c){let N=c[D];!N.visible||N.failed||!y(N)||(P++,N.motion||U++)}Fa(P,U)}if(f.length&&!m.moving&&w(),za(R,m),!m.noMedia){v.select(P=>{let U=c[P],D=Math.max(95,Math.min(innerWidth,innerHeight)*.45)+U.pixels*.58;return U.px>=-D&&U.py>=-D&&U.px<=innerWidth+D&&U.py<=innerHeight+D});for(let P of[...Object.keys(ja.gigs),"916"]){let U=c[P];v.apply(U,!s||!U.motion?(D,N)=>{U.visible&&(U.windows??(U.windows=x_(U.holder,P)),U.windows.draw(D,N))}:null)}}if(s){for(let P of Object.values(c)){if(!P.group||(P.group.visible=P.visible&&(!m.solo||m.solo===P.k)&&(!m.only||m.only.includes(P.k)),!P.group.visible))continue;let U=Math.abs(P.px-innerWidth/2)<innerWidth*.43&&Math.abs(P.py-innerHeight/2)<innerHeight*.54;P.geometry.visible=!m.moving&&(m.active===P.k||U&&P.pixels>490||P.pixels>235&&["03","06","09"].includes(P.k)),ka(P,R,m,{pixels:P.pixels,active:P.k===m.active,day:m.day,printAge:m.printAt==null?null:Math.max(0,R-m.printAt)})}a&&(m.capture||m.awake==="03"||!a.parked)&&(a(m.capture?R:zh("03")),a.parked=!0),s.render(r,o),u++}}}let{sync:M,forceFilm:_}=v;function I(){return{screens:Object.fromEntries(Object.values(c).filter(R=>R.linked).map(R=>[R.k,R.linked.video.dataset.film])),awake:m.awake,elapsed:zh(m.awake),webgl:!!s,loaded:p,pending:f.length+l.size,draws:u,train:!!a,triangles:s?.info.render.triangles,live:v.info(),active:m.active,zoom:m.scale,px:[m.cx,m.cy],models:Object.values(c).filter(R=>R.motion).map(R=>R.k),court:c["06"].motion?.debug}}return{tick:T,place:x,updateSize:d,info:I,forceFilm:_,sync:M,slots:c,fail:b,films:v,park(){f.length=0,E()},get renderer(){return s}}}var Ir=[...new Set(K.days.map(i=>i[0].slice(0,7)))],Xd=i=>i.reduce((t,e)=>t+e,0),qd=i=>i.toLocaleString("zh-CN"),Di=i=>K.chapters[i]?.host||i;function tc(i,t="",e=""){return'<div class="nearby '+e+'">'+i.filter(n=>n!==t).map(n=>{let s=K.chapters[n];return'<button data-go="'+n+'"><img loading="lazy" alt="" src="map/'+Di(n)+'.webp"><span><small>'+jt(s.where)+"</small><b>"+jt(s.what)+"</b></span></button>"}).join("")+"</div>"}function Yd(){let i="";return'<section class="toolwall"><h2>这一年的工具箱</h2><p class="hint">日期取自其中一篇相关日记。</p>'+K.tools.map(([t,e,n,s,r])=>{let o=r===i?"":"<h3>"+jt(r)+"</h3>";return i=r,o+"<details><summary>"+jt(t)+"<time>"+e.slice(5).replace("-"," / ")+"</time></summary><p>"+jt(n)+'</p><button data-go="'+s+'">'+jt(K.chapters[s].label)+Ne("next")+"</button></details>"}).join("")+"</section>"}function Zd(i,t){let e=K.stats.rows,n=e.map((m,v)=>v),s=m=>+m.slice(5)+" 月",r=["日记","字符","照片"],o=["篇","个","张"],a=Ir.map(m=>n.filter(v=>K.days[v][0].startsWith(m))),c=t==="72"?2:0,l=-1,f=0,h=n.filter(m=>K.days[m][1].includes("M")&&K.days[m][1].includes("P"));i.innerHTML=(t==="73"||t==="07"?'<section class="duals"><h2>有 9 天，「混」和快乐同时出现</h2><div class="daytabs">'+h.map(m=>'<button data-both="'+m+'">'+K.days[m][0].slice(5).replace("-",".")+"</button>").join("")+'</div><div class="both" aria-live="polite"></div></section>':"")+(t==="73"?"":'<section class="shelf"><h2>这一年写下了多少</h2><div class="totals"></div><div class="monthly"></div><div aria-live="polite" class="readout"></div><p class="hint">从 2025 年 12 月 14 日到 2026 年 12 月 14 日。两个十二月都只算生日区间内的日子。字符包含标点和换行。</p></section><section class="topics"><h2>这些事，在哪些天写过</h2><div class="daytabs">'+K.stats.tags.map((m,v)=>'<button data-topic="'+v+'">'+m+"</button>").join("")+'</div><div class="stripes" aria-live="polite"></div><p class="hint terms"></p></section>');function u(m){if(!i.querySelector(".both"))return;for(let d of i.querySelectorAll("[data-both]"))d.setAttribute("aria-pressed",Number(d.dataset.both)===m);let[v,,g]=K.days[m];i.querySelector(".both").innerHTML="<small>"+v+"　日记摘录</small>"+["M","P"].map(d=>"<q>"+jt(g.find(b=>b[0].includes(d))[1])+"</q>").join("")}function p(){if(t==="73")return;let m=a.map(y=>Xd(y.map(E=>e[E][c]))),v=Math.max(...m);i.querySelector(".totals").innerHTML=r.map((y,E)=>'<button data-count="'+E+'" aria-pressed="'+(E===c)+'">'+y+"<b>"+qd(Xd(e.map(w=>w[E])))+"</b></button>").join("");let g=i.querySelector(".monthly"),d=l<0?m.indexOf(v):l;g.innerHTML=m.map((y,E)=>'<button aria-label="'+Ir[E]+"，"+y+o[c]+'" data-month="'+E+'" aria-pressed="'+(E===d)+'"><i style="height:'+Math.max(2,100*y/v)+'%"></i><small>'+Ir[E].slice(5)+"</small></button>").join(""),i.querySelector(".readout").innerHTML="<b>"+Ir[d].slice(0,4)+" 年 "+s(Ir[d])+"</b>　"+qd(m[d])+" "+o[c]+(m[d]===v?"　·　最多":"");for(let y of i.querySelectorAll("[data-topic]"))y.setAttribute("aria-pressed",Number(y.dataset.topic)===f);let b=e.map(y=>y[3].includes(f)),S=b.filter(Boolean).length;i.querySelector(".stripes").innerHTML="<b>"+S+" 天</b>提到过"+jt(K.stats.tags[f])+'<div class="stripes-row">'+a.map((y,E)=>"<span><i>"+y.map(w=>'<em class="'+(b[w]?"hit":"")+'"></em>').join("")+"</i><small>"+Ir[E].slice(5)+"</small></span>").join("")+"</div>",i.querySelector(".terms").textContent="每竖条是一个月，每格一天。按「"+K.stats.terms[f].join("、")+"」匹配原文，同一天只记一次，提及天数不等于实际次数。"}i.addEventListener("click",m=>{let v=m.target.closest("button");if(!v)return;let g=v.dataset;if(g.both!=null){u(+g.both);return}g.count!=null&&(l=-1,c=+g.count),g.month!=null&&(l=+g.month),g.topic!=null&&(f=+g.topic);let d=v.getBoundingClientRect().top;p();let b=i.querySelector("[data-"+Object.keys(g)[0]+'="'+Object.values(g)[0]+'"]');b&&(b.focus({preventScroll:!0}),i.closest("#leaf").scrollTop+=b.getBoundingClientRect().top-d)}),p(),u(h.find(m=>K.days[m][0]==="2026-10-20")??h[0])}function Jd([i,,t]){return'<figure class="entry"><figcaption><time datetime="'+i+'">'+i.replaceAll("-",".")+"</time>　手记</figcaption><blockquote>"+jt(t)+"</blockquote></figure>"}function $d(i){let t=K.chapters[i],e=[];i==="916"&&e.push('<div class="still film-still"><video class="clip" autoplay muted loop playsinline controls preload="metadata" poster="map/'+i+'.webp" aria-label="静音片段"></video></div>');function n(r,o,a){r?.forEach(([c,l,f],h)=>e.push('<button class="still" data-'+o+'="'+h+'" title="'+jt(f)+'"><img loading="'+(h?"lazy":"eager")+'" decoding="async" src="'+a+"/"+jt(c)+'" alt="'+jt(f)+'"><span>'+jt(f)+"</span>"+Ne("expand")+"</button>"))}n(t.closeups,"closeup","images"),n(t.gallery,"photo","album"),e.length||e.push('<button class="still maquette" data-act="maquette" aria-label="看模型大图"><img alt="'+jt(t.title)+'" src="images/'+Di(i)+'.webp">'+Ne("expand")+"</button>");let s=i==="918"?"部服设计原图 · 轻点放大":i==="916"?"《淮海战役》生成素材 · 10 秒":t.closeups?"宿舍模型":t.gallery.length?t.gallery[0][3]?"日记原图":"作品原图":"模型近景";return'<section class="strip'+(i==="918"?" garment":"")+'" aria-label="画面"><div class="frames">'+e.join("")+'</div><div class="legend-line"><span>'+s+"</span>"+(e.length>1?'<button data-act="advance" aria-label="下一张"><b>1</b> / '+e.length+Ne("next")+"</button>":"")+"</div></section>"}function Kd(i,t,e){let n=i.querySelector(".frames"),s=n.querySelector("video"),r=i.querySelector(".legend-line b"),o=[...n.children],a=0;if(r){let c=r.parentElement;c.onclick=()=>{let l=o[(a+1)%o.length].offsetLeft;n.scrollTo({left:l,behavior:e.pause?"instant":"smooth"})},n.onscroll=()=>{let l=n.scrollLeft+1;a=o.reduce((f,h,u)=>Math.abs(l-h.offsetLeft)<Math.abs(l-o[f].offsetLeft)?u:f,0),r.textContent=a+1,a&&s&&!s.paused&&s.pause()}}s&&(Ih(s),oo(t).then(c=>{s.isConnected&&(s.autoplay=!e.pause,s.src=c,e.pause||s.play().catch(()=>{}))}).catch(()=>{s.isConnected&&s.replaceWith("暂时无法播放")}))}function jd(i){let t=K.chapters[i];return'<p class="hint">现场视频 · '+jt(t.recording)+" · "+t.seconds.toFixed(1)+" 秒 · 静音循环</p>"}function Qd(){let i=[...new Set(K.days.map(t=>t[0].slice(0,7)))];return'<h2>哪几个月总在写这个词？</h2><p class="hint">点开一行，看它这一年里每个月出现的次数。</p><div class="frequencies">'+K.words.map(([t,e,n],s)=>{let r=K.wordMonths[s],o=Math.max(...r),a=r.map((c,l)=>'<li aria-label="'+i[l]+"，"+c+' 次" title="'+i[l]+" · "+c+' 次"><strong>'+c+'</strong><s style="height:'+Math.max(1,47*c/o)+'px"></s><time>'+Number(i[l].slice(-2))+"</time></li>").join("");return'<details name="term" '+(s?"":"open")+"><summary><b>"+jt(t)+'</b><span><i style="width:'+e/K.words[0][1]*100+'%"></i></span><small>'+e+" 次 · "+n+" 天</small></summary><ol>"+a+"</ol></details>"}).join("")+"</div>"}function tp(){return'<h2>把这九张唱片带走</h2><section class="discography">'+K.albumArt.map(([i,t,e,n],s)=>'<a href="'+jt(n)+'" target="_blank" rel="noopener noreferrer"><span data-cover="'+s+'"><i>'+String(s+1).padStart(2,"0")+"</i></span><small>"+jt(i)+" · "+e+"</small><b>"+jt(t)+" ↗</b></a>").join("")+'</section><p class="hint">点封套可在 Apple Music 查看专辑。</p>'}function ep(i){K.privateArt&&Va().then(t=>i.querySelectorAll("[data-cover]").forEach((e,n)=>{let s=new Image;s.alt="",s.src=t[n],e.replaceChildren(s)})).catch(()=>{})}var nc={P:"#f5a435",F:"#1eaa8f",U:"#76c1b9",T:"#417bd7",A:"#ed544b",M:"#9872ca"},y_="一二三四五六日",Pr=[...new Set(K.days.map(i=>i[0].slice(0,7)))],ec=i=>i==="-"?"无日记":i?Array.from(i,t=>K.marks[t]).join(" / "):"有记录，未选摘",np=i=>!i||i==="-"?i==="-"?"transparent":"#cfd7d4":i.length===1?nc[i]:"linear-gradient(135deg,"+Array.from(i,(t,e)=>nc[t]+" "+e*100/i.length+"% "+(e+1)*100/i.length+"%").join(",")+")",__=i=>i.slice(0,4)+" 年 "+Number(i.slice(5))+" 月";function ip(i,t){let e=Object.keys(nc).map(l=>[l,K.days.filter(([,f])=>f.includes(l)).length]),n=t.day??K.days.findIndex(l=>l[0]==="2026-06-28"),s="";function r(){let l=K.days.map(([h,u],p)=>{let m=Pr.indexOf(h.slice(0,7))+1,v=+h.slice(-2);return'<button class="'+(n===p?"chosen ":"")+(u==="-"?"none":"")+'" title="'+h+" "+ec(u)+'" aria-label="'+h+" "+ec(u)+'" data-date="'+p+'" style="grid-area:'+m+"/"+(v+1)+";background:"+np(u)+";opacity:"+(u.includes(s)?1:.16)+'"></button>'}).join(""),f=e.map(([h,u])=>'<button data-mark="'+h+'" aria-pressed="'+(s===h)+'" class="'+(s===h?"chosen":"")+'"><i style="background:'+nc[h]+'"></i>'+jt(K.marks[h])+" "+u+"</button>").join("");i.querySelector(".legend").innerHTML=f,i.querySelector(".year").innerHTML=Pr.map((h,u)=>'<span style="grid-area:'+(u+1)+'/1">'+h.slice(5)+"</span>").join("")+l,i.querySelector(".key").textContent=s?"高亮了「"+K.marks[s]+"」的日子。再点一次恢复全年。":"每行一个月，斜分色的日子里写了不止一种感受。点颜色可以筛选，点日期可以看原句。"}function o(l){n=l,t.day=n,t.dirty=!0;let[f,h,u]=K.days[n],p=f.slice(0,7),m=Pr.indexOf(p),v=K.days.map((b,S)=>[...b,S]).filter(b=>b[0].startsWith(p)),g=+v[0][0].slice(-2),d=(new Date(p+"-01T00:00:00Z").getUTCDay()+g-2+7)%7;i.querySelector(".monthbar").innerHTML='<button class="tool round" aria-label="上个月" data-offset="-1" '+(m?"":"disabled")+">"+Ne("back")+"</button><strong>"+__(p)+'</strong><button class="tool round" aria-label="下个月" data-offset="1" '+(m===Pr.length-1?"disabled":"")+">"+Ne("next")+"</button>",i.querySelector(".days").innerHTML=[...y_].map(b=>"<span>"+b+"</span>").join("")+v.map(([b,S,y,E],w)=>'<button data-date="'+E+'" aria-label="'+b+" "+ec(S)+'" class="'+(E===n?"selected ":"")+(S==="-"?"blank":"")+'" style="'+(w?"":"grid-column:"+(d+1)+";")+"opacity:"+(S.includes(s)?1:.45)+'">'+Number(b.slice(-2))+'<i style="background:'+np(S)+'"></i></button>').join(""),i.querySelector(".dayread").innerHTML="<figcaption>"+f+"　"+jt(ec(h))+"</figcaption>"+(u.length?[u.find(([b])=>b===s)||u[0]].map(([,b])=>"<blockquote>"+jt(b)+"</blockquote>").join(""):'<p class="hint">'+(h==="-"?"这天没有留下日记。":"这天有日记，展签里留了白。")+"</p>")+'<button class="action" data-hop="true">下一个有摘录的日子 '+Ne("next")+"</button>",r()}let a=K.days.map((l,f)=>l[1].includes("P")&&l[1].includes("M")?f:-1).filter(l=>l>=0);i.innerHTML='<h2>这一年，我怎么形容自己</h2><p class="hint">这一年有 364 天写了日记。在摘出的 134 天里，有 27 天写下了不同感受。</p><button class="more mixday" data-mixed="1">'+a.length+" 天说自己在混，也写了开心的事 "+Ne("next")+'</button><div class="legend"></div><div class="year"></div><p class="hint key"></p><div class="monthbar"></div><div class="days"></div><figure class="entry dayread" aria-live="polite"></figure>';function c(){for(let l=1;l<=366;l++){let f=(n+l)%366,h=K.days[f];if(h[2].length&&h[1].includes(s))return f}return n}i.addEventListener("click",l=>{let f=l.target.closest("button");if(!f)return;let h=f.dataset;if(h.mixed)s="",o(a[(a.indexOf(n)+1)%a.length]),i.querySelector(".dayread").scrollIntoView({block:"nearest"});else if("date"in h){let u=!!f.closest(".year");o(+h.date),u&&i.querySelector(".dayread").scrollIntoView({block:"nearest"})}else if(h.offset){let u=Pr[Pr.indexOf(K.days[n][0].slice(0,7))+ +h.offset],p=([v])=>v.startsWith(u),m=K.days.findIndex(v=>p(v)&&v[2].length&&v[1].includes(s));o(m===-1?K.days.findIndex(p):m)}else h.mark?(s=h.mark===s?"":h.mark,o(s&&!K.days[n][1].includes(s)?c():n)):h.hop&&o(c())}),o(n)}var M_=i=>'<img alt="" src="map/'+i+'.webp">',b_=i=>'<div class="gig" aria-label="六座场馆">'+ed.map(t=>{let[e,n,s]=K.gigs[t];return'<button data-go="'+t+'" title="'+jt(n)+'" class="'+(t===i?"active":"")+'">'+s+"<small>"+e+"</small></button>"}).join("")+"</div>",ou=i=>["images/"+Di(i)+".webp",K.gigs[i]?.[1]||K.chapters[i].title,K.chapters[i].date],au=i=>["images/study"+i+".webp",i==="04"?"机械臂上的钻石台":"深圳的「薯条台」","舞台装置 · 模型特写"],S_=(i,t,e="next",n="more")=>'<button data-act="'+i+'" class="'+n+'">'+jt(t)+Ne(e)+"</button>";function sp(i,t,e,n){let s=vt("#shade"),r=vt("#drawer"),o=vt("#leaf"),a=vt("#lightbox"),c=vt("#media"),l=null,f=[],h=0,u=null,p=()=>[...r.querySelectorAll("button:not(:disabled),a[href],summary,video[controls]")].filter(x=>x.offsetWidth>0);function m(){if(a.open&&a.close(),!r.hidden){r.hidden=s.hidden=!0,i.reading=null,document.body.classList.remove("reading"),i.day=null,i.dirty=!0;for(let x of document.querySelectorAll("main,header,#peek,.zoom,#welcome,#sides,#mode"))x.inert=!1;o.replaceChildren(),u?.focus({preventScroll:!0}),u=null}}vt("#close").onclick=s.onclick=m;function v(x){r.hidden&&(u=document.activeElement),r.hidden=s.hidden=!1;for(let M of document.querySelectorAll("main,header,#peek,.zoom,#welcome,#sides,#mode"))M.inert=!0;i.reading=Di(l),i.dirty=!0,document.body.classList.toggle("reading",!!l),o.innerHTML=x,o.scrollTop=0;let T=o.querySelector(".kicker");vt("#binding").textContent=T?.textContent||"",T?.remove(),o.focus({preventScroll:!0})}function g(x){let T=x.querySelector("img"),M=new Map,_=1,I=0,R=0,P,U,D=(W,J)=>Math.max(-J,Math.min(W,J));function N(){I=D(I,Math.max(0,(T.offsetWidth*_-x.clientWidth)/2)),R=D(R,Math.max(0,(T.offsetHeight*_-x.clientHeight)/2)),T.style.transform="translate("+I+"px,"+R+"px) scale("+_+")",x.classList.toggle("magnified",_>1),x.setAttribute("aria-label",_>1?"还原图片":"放大图片")}function Z(){let[W,J=W]=M.values(),rt=x.getBoundingClientRect();return{u:(W.clientX+J.clientX-rt.left-rt.right)/2,v:(W.clientY+J.clientY-rt.top-rt.bottom)/2,gap:Math.hypot(W.clientX-J.clientX,W.clientY-J.clientY),z:_,x:I,y:R}}function H(W,J,rt){_=Math.min(5,Math.max(1,rt)),I=J.u+(W.x-W.u)*_/W.z,R=J.v+(W.y-W.v)*_/W.z,N()}function et(W){H(W,W,_>1?1:Math.max(2.6,Math.min(4,T.naturalWidth/T.offsetWidth)))}x.onpointerdown=W=>{W.button!==0||M.size>=2||(x.setPointerCapture(W.pointerId),M.set(W.pointerId,W),P=Z(),U=M.size===1?P:null)},x.onpointermove=W=>{if(!M.has(W.pointerId))return;M.set(W.pointerId,W);let J=Z();H(P,J,P.gap>4?P.z*J.gap/P.gap:P.z)},x.onpointerup=x.onpointercancel=x.onlostpointercapture=W=>{if(!M.has(W.pointerId))return;M.set(W.pointerId,W);let J=Z();if(M.delete(W.pointerId),M.size&&(P=Z()),W.type!=="pointerup"||!U)return;let rt=J.u-U.u,St=J.v-U.v;Math.hypot(rt,St)<7?et(U):f.length>1&&_===1&&Math.abs(rt)>52&&Math.abs(St)<Math.abs(rt)*.6&&d(f,h+(rt<0?1:-1)),U=null},x.onkeydown=W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),et({x:I,y:R,z:_,u:0,v:0}))},N()}function d(x,T=0){f=x,h=(T+x.length)%x.length;let[M,_,I]=x[h];c.innerHTML='<div class="image-window" role="button" tabindex="0"><img draggable="false" src="'+jt(M)+'" alt="'+jt(_)+'"></div><div class="bar"><button class="tool round" aria-label="上一张" data-step="-1" '+(x.length>1?"":"hidden")+">"+Ne("back")+'</button><div class="caption"><b>'+jt(_)+"</b><br><small>"+jt(I)+(x.length>1?" · "+(h+1)+" / "+x.length:"")+'</small></div><button class="tool round" aria-label="下一张" data-step="1" '+(x.length>1?"":"hidden")+">"+Ne("next")+'</button></div><a href="'+jt(M)+'" target="_blank" rel="noopener">打开原图 ↗</a>',a.open||a.showModal(),g(c.firstElementChild)}function b(x){let T=K.chapters[x].section,M=["images/area"+T+".webp",K.centers[T][3]+" · 区域合影","19 岁的物证"];d(x===T?[M,ou(x)]:[ou(x),M])}c.addEventListener("click",x=>{let T=x.target.closest("[data-step]");T?d(f,h+Number(T.dataset.step)):x.target===c&&a.close()});let S=vt("#exit");S.addEventListener("touchend",x=>{!x.cancelable||!a.open||(x.preventDefault(),a.close())},{passive:!1}),S.onclick=()=>{a.open&&a.close()},a.onclose=()=>{f=[],c.replaceChildren()};function y(){return!1}function E(){l=null,v('<div class="kicker">2025.12.14　—　2026.12.14</div><h1>19 岁的物证</h1><p>过完这两个生日，我给自己留了 529 篇日记，1,281 张照片。现在挑出一些，做成一座可以随手走走的小城。</p><label class="find"><span>查找</span><input type="search" id="finder" placeholder="舍友、滑雪、部服…"  autocomplete="off"></label><div id="hits"></div><div id="routes">'+We.map(x=>{let T=K.chapters[x];return'<section><button class="route" data-go="'+x+'">'+M_(x)+'<div><div class="kicker">'+x+"　"+K.centers[x][3]+"</div><strong>"+(x==="04"?"三位歌手，六座场馆":jt(T.title))+"</strong></div>"+Ne("arrow")+"</button>"+tc(K.groups[x].filter(M=>!Ci.has(M)).concat(Object.keys(K.chapters).filter(M=>K.chapters[M].section===x&&K.chapters[M].host)),x)+"</section>"}).join("")+'</div><h2>怎么逛</h2><p class="hint">单指或鼠标拖动地图平移，双指或滚轮缩放（缩小可看全城，拉近可看建筑细节）。点顶部的街区按钮，横滑查看各区。再点按钮或拖动地图收起。近看时，中央标签会在三秒后收起。点建筑可以重新查看。</p><p class="hint">轻点声音图标开关音乐。跨区时两首歌会交替淡入淡出，回来还能接着听。</p><details class="facts" id="makers"><summary>模型与素材致谢</summary><p class="hint">生日广场与演唱会区的八件模型选自 MakerWorld。感谢各位作者，以及把卜卜变成毛绒版的 AntiGravity。</p><ul class="maker-list">'+[["皇冠蛋糕","挖咖喱修好了高架","3311497"],["卜卜","🍃一叶造物","491701"],["邓紫棋手办","不应有恨","3114893"],["五球塔","蛋破发光","1810751"],["五色球","鵬GG丶吖","1931438"],["摩天轮","可爱小西西f5x","1886127"],["安可大球","Wwwwwjx","2654919"],["陶喆手办","zhx","2336197"]].map(([x,T,M])=>"<li><span>"+x+" · "+T+"</span><small>#"+M+"</small></li>").join("")+'</ul><p class="hint">六座现场共用一段现场原声，其他街区播放邓紫棋录音室版节选。'+Ch("audio/credits.txt","曲目与署名")+'</p><p class="hint">生日广场的祝福片段来自 '+Ch(K.birthday?.source,"Jason-L 的现场记录")+'。六座场馆的现场片段分别列在各自的回忆卡里。网页使用 Three.js、fflate 和 Lobe Icons。</p></details><details class="facts"><summary>为什么少了 05</summary><p>中间那一格，留给二十岁的我。朋友圈里才看得到。</p></details><p class="hint">引号内均为这一年的日记原文摘录。</p>'),vt("#finder").oninput=x=>{let T=x.target.value.trim().toLowerCase();vt("#routes").hidden=!!T;let M=Object.entries(K.chapters).filter(([_,I])=>!Ci.has(_)&&[I.title,I.topic,I.label,K.music[_]?.title,K.music[_]?.preferred,K.centers[_]?.[3],...(I.gallery||[]).map(R=>R[2]),...I.aliases||[],I.lead,I.date,I.letter,...I.quotes.flat(),...K.gigs[_]||[],...K.tools.filter(R=>R[3]===_).map(R=>R[0])].join(" ").toLowerCase().includes(T)).map(([_])=>_);vt("#hits").innerHTML=T?'<p class="hint">'+M.length+" 段故事</p>"+tc(M):""}}function w(x){l=x;let T=K.chapters[x],M=T.section,_=K.gigs[x],I=x==="04"||x==="45",R=x==="09"?'<div id="printer"><p>到了生日，连这条朋友圈也交给了 AI。</p>'+S_("print","打印结算单","next","primary")+"</div>":"";v('<div class="kicker">'+M+"　/　"+jt(T.where)+'</div><article class="moment"><div class="eventdate"><time>'+jt(T.date)+"</time>"+(_?"<span>"+jt(_[1])+"</span>":"")+"</div><h1>"+jt(T.title)+"</h1><p>"+jt(T.lead)+"</p>"+$d(x)+T.quotes.map(Jd).join("")+"</article>"+(_?b_(x):"")+(T.holiday?'<div class="holiday"><b>国庆这几天</b><nav>'+K.holiday.map((P,U)=>'<button data-go="'+P+'" aria-current="'+(x===P)+'"><small>10.0'+(U+1)+"</small>"+["香港","深圳","澳门","广州","深圳场外"][U]+"</button>").join("")+"</nav></div>":"")+(T.letter?'<section class="letter"><h2>写给我的舍友</h2>'+T.letter.split(`

`).map(P=>"<p>"+jt(P)+"</p>").join("")+"</section>":"")+R+(x==="09"?'<details class="facts" id="tools"><summary>这一年用过、试过和见过的 AI</summary>'+Yd()+"</details>":"")+(x==="07"?'<div id="shelf"></div>':"")+(Di(x)==="85"?"<h2>另外两张地图</h2>"+tc(["85","86","87"],x):"")+(I?'<button class="study" data-act="study"><img src="'+au(x)[0]+'" alt="" loading="lazy"><span><b>'+jt(au(x)[1])+"</b><small>放大看舞台装置</small></span>"+Ne("expand")+"</button>":"")+(x==="75"?Qd():x==="46"?tp():x==="810"?'<div class="scroll-note"><strong>84 次</strong>写进日记，分布在 <strong>57 天</strong>。<p>刷得最久的一次停在 9.5 小时，一刷天就亮了。</p></div>':"")+(x==="07"?'<section id="calendar"></section>':"")+(_?jd(x,i):"")),vt("#shelf")&&Zd(vt("#shelf"),x),x==="07"&&ip(vt("#calendar"),i),Kd(o,x,i),x==="46"&&ep(o)}return o.addEventListener("click",x=>{let T=x.target.closest("button");if(!T)return;let{go:M,act:_,photo:I}=T.dataset;if(M){if(M===l){m();return}if(l&&Di(l)===Di(M)){w(M);return}t(M);return}if(!l)return;let R=K.chapters[l];if(T.dataset.closeup!=null){d(R.closeups.map(([P,U,D])=>["images/"+P,D,U]),+T.dataset.closeup);return}if(I!=null){d(R.gallery.map(([P,U,D])=>["album/"+P,D,U]),+I);return}_==="maquette"?d([ou(l)]):_==="square"?b(l):_==="study"?d([au(l)]):_==="menu"?E():_==="forward"?t(We[(We.indexOf(R.section)+1)%We.length]):_==="print"&&(e(),T.hidden=!0,vt("#printer").insertAdjacentHTML("beforeend",'<div id="receipt" role="status"><small>2026.12.14　|　NO. 0529</small><span>经过一年的不懈努力，</span><span>我终于通过AI提效，</span><span>成功把自己优化掉了。</span><div class="saving"><b>本年度共节省</b><strong>1 人</strong></div></div>'),vt("#receipt").scrollIntoView({block:"nearest"}))}),{story:w,menu:E,key:y,square:b,close:m}}function rp(){let i=new Set,t=[],e,n,s=0,r=null,o=null,a=0,c=1,l=0,f=0,h=null;function u(){let x=performance.now();h&&!h(x)&&(h=null);let T=!!h;for(let M of i)M.g||(M.shape&&!M.shape(x)&&(M.shape=null),M.a.volume=Math.min(1,Math.max(0,M.vol*c)),T=T||!!M.shape);T||(clearInterval(f),f=0)}function p(){f||(f=setInterval(u,19))}function m(){let x=window.AudioContext||window.webkitAudioContext;if(!e&&x&&location.protocol!=="file:")try{e=new x({latencyHint:"playback"}),n=e.createGain(),n.gain.value=c,n.connect(e.destination)}catch{e=n=null}e&&e.state!=="running"&&e.resume().catch(()=>{})}function v(){if(t.length)return t.pop();let x=new Audio;x.preload="auto",x.setAttribute("playsinline","");let T={a:x};if(e)try{T.g=e.createGain(),T.g.gain.value=0,T.g.connect(n),T.input=e.createMediaElementSource(x),T.input.connect(T.g)}catch{T.g?.disconnect(),T.g=null}return T}function g(x){if(!i.delete(x))return;clearTimeout(x.done),clearTimeout(x.timeout),++x.fade;let T=x.a;T.onplaying=T.onended=T.onerror=T.onloadedmetadata=T.onseeked=T.oncanplay=null,T.pause(),T.removeAttribute("src"),T.load(),x.g?(x.g.gain.cancelScheduledValues(e.currentTime),x.g.gain.value=0):T.volume=0,t.push(x.ch)}function d(x,T,M,_=performance.now()){clearTimeout(x.done);let I=x.g?x.g.gain.value:x.vol,R=_,P=U=>{let D=U*Math.PI*.5;return T?Math.hypot(I*Math.cos(D),Math.sin(D)):I*Math.cos(D)};if(x.g){let U=x.g.gain,D=e.currentTime;U.cancelScheduledValues(D),U.setValueAtTime(I,D);for(let N=1;N<=36;N++)U.linearRampToValueAtTime(P(N/36),D+M*N/36)}else x.shape=U=>{let D=Math.max(0,Math.min(1,(U-R)/1e3/M));return x.vol=Math.min(1,P(D)),D<1},p();T||(x.until=R+M*1e3,x.done=setTimeout(()=>g(x),M*1e3+25))}function b(x,T=.52){let M=++l,_=c,I=performance.now();if(T<=0){h=null,c=x,n&&(n.gain.cancelScheduledValues(e.currentTime),n.gain.setValueAtTime(x,e.currentTime));for(let R of i)R.g||(R.a.volume=Math.min(1,x*R.vol));return}if(n){let R=n.gain,P=e.currentTime,U=R.value;R.cancelScheduledValues(P),R.setValueAtTime(U,P),R.linearRampToValueAtTime(x,P+T)}if(n&&![...i].some(R=>!R.g)){c=x;return}h=R=>{if(M!==l)return!1;let P=Math.max(0,Math.min(1,(R-I)/(T*1e3)));return c=_+(x-_)*P,P<1},p()}function S(){s++,clearTimeout(a),o&&(g(o),o=null)}function y(){S(),r=null;for(let x of i)g(x)}function E(x,T,M,_){S(),m();let I=s,R=[...i].find(J=>J!==r);if(r?.k===x&&!r.a.paused)return;if(R?.k===x&&!R.a.paused){let J=r;r=R,M(R,J);let rt=performance.now();J&&d(J,!1,1.65,rt),d(R,!0,1.65,rt);return}if(R){a=setTimeout(()=>{I===s&&E(x,T,M,_)},Math.max(35,R.until+40-performance.now()));return}let P=v(),{a:U,g:D}=P,N={ch:P,a:U,g:D,k:x,fade:0,vol:0};i.add(N),o=N,D||(U.volume=0);let Z=!1,H=!1,et=()=>{if(i.has(N)){if(g(N),o===N)o=null;else if(r===N)r=null;else return;_(x,r)}},W=()=>{H||!i.has(N)||I!==s||(H=!0,U.play().catch(et))};N.timeout=setTimeout(et,2e4),U.onerror=et,U.onloadedmetadata=()=>{if(!i.has(N)||I!==s||Z)return;Z=!0;let J=T>=0&&T<U.duration-.3?T:0;J>.05?U.currentTime=J:W()},U.oncanplay=()=>{!i.has(N)||I!==s||!Z||U.seeking||W()},U.onseeked=()=>{if(!i.has(N)||I!==s||!Z)return;if(!H){W();return}if(o!==N||U.seeking||U.paused||U.readyState<2)return;clearTimeout(N.timeout);let J=r;o=null,r=N,M(N,J);let rt=performance.now();J&&d(J,!1,1.65,rt),d(N,!0,J?1.65:.47,rt)},U.onplaying=()=>{if(I!==s||o!==N||!Z||U.seeking||U.paused||U.readyState<2)return;clearTimeout(N.timeout);let J=r;o=null,r=N,M(N,J);let rt=performance.now();J&&d(J,!1,1.65,rt),d(N,!0,J?1.65:.47,rt)},U.onended=()=>{r===N&&(U.currentTime=0,U.play().catch(et))},U.src=K.music[x].src,U.load()}function w(){return[...i].map(x=>({id:x.k,time:x.a.currentTime,paused:x.a.paused,gain:x.g?.gain.value??x.vol,active:x===r}))}return{wake:m,play:E,cancel:S,stop:y,duck:b,info:w,level:()=>n?.gain.value??c}}var op=new Map,ap=i=>"nineteen.mp3.4."+i+"."+K.music[i].version;function w_(i){let t=ap(i),e=op.get(t);if(e===void 0)try{let n=localStorage.getItem(t);n!==null&&(e=Number(n))}catch{}return Number.isFinite(e)&&e>=0?e:K.music[i].entry}function ic(i){if(!i)return;let t=ap(i.k),e=i.a.currentTime;if(!(!Number.isFinite(e)||e<0)){op.set(t,e);try{localStorage.setItem(t,e.toFixed(3))}catch{}}}function cp(){let i=vt("#music"),t=rp(),e=!1,n="01",s=null,r=null,o=!1,a=!1,c=!1,l=0,f=0,h=Date.now().toString(36)+Math.random().toString(36).slice(2),u="nineteen.sound.owner",p;try{p=new BroadcastChannel(u),p.onmessage=E=>{o&&E.data!==h&&d()}}catch{}window.addEventListener("storage",E=>{o&&E.key===u&&E.newValue!==h&&d()});function m(){try{localStorage.setItem(u,h)}catch{}p?.postMessage(h)}function v(){let E=o?"关闭音乐":"开启音乐";i.innerHTML=Ne(o?"sound":"mute")+"<span>"+E+"</span>",i.title=E,i.classList.toggle("playing",o),i.setAttribute("aria-label",E),i.setAttribute("aria-pressed",String(o)),window.dispatchEvent(new CustomEvent("citysound",{detail:o&&!a&&n==="01"&&e}))}function g(){clearTimeout(l),clearInterval(f),r=null,ic(s),s=null,t.stop()}function d(){o=!1,g(),v()}function b(){if(!o||a||s?.k===n)return;let E=n;r=E,t.play(E,w_(E),(w,x)=>{ic(x),s=w,r=null,clearInterval(f),f=setInterval(()=>ic(s),4e3)},(w,x)=>{r=null,x||d()})}function S(E){if(!K.music[E]||n===E)return;let w=E==="01"||n==="01";if(ic(s),n=E,!(!o||a)){if(w){g(),v(),b();return}clearTimeout(l),t.cancel(),r=null,s?.k!==E&&(r=E,l=setTimeout(b,1050))}}window.addEventListener("cakewindow",E=>{e=!!E.detail,!(n!=="01"||!o||a)&&v()});function y(){let E=document.hidden;a!==E&&(a=E,o&&(a&&g(),v(),a||(m(),b())))}return document.addEventListener("visibilitychange",y),window.addEventListener("pagehide",()=>{a=!0,g(),v()}),window.addEventListener("pageshow",y),window.addEventListener("cakevoice",E=>{let w=!!E.detail&&o&&!a;w!==c&&(c=w,t.duck(w?.012:1,w?0:.55))}),i.onclick=()=>{if(o){d();return}o=!0,a=document.hidden,m(),t.wake(),v(),b()},v(),{stop:d,select:S,info:()=>({enabled:o,section:n,track:s?.k,paused:a||!o,at:s?.a.currentTime||0,queued:r,decks:t.info(),level:t.level(),ducked:c,cakeWindow:e})}}var os=vt("#table"),T_=vt("#tags"),lp=vt("#peek");document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=Ne(i.dataset.icon));var pu=matchMedia("(prefers-reduced-motion:reduce)"),rs=0,vo=0,sc=0,lu=0,Ni=null,rc=!0,oc=!1,yo=null,hp=null,as=(i,t,e)=>Math.min(e,Math.max(t,i)),Dn=()=>innerWidth<=740,ct={scale:1,cx:2040,cy:1520,capture:new URLSearchParams(location.search).has("capture"),active:null,pause:pu.matches,dirty:!0,moving:!1,day:null,printAt:null},$e=Wd(vt("#space"),vt("#world"),vt("#films"),ct),Ur=cp(),Nn=sp(ct,Nr,()=>{ct.printAt=rs,ct.dirty=!0},()=>$e.sync()),hu=null,ln=!1,cn=null,uu=null,_o=Vd(ct),mu=vt("#mode"),cc=!!$e.renderer&&!ct.capture;function gu(){mu.hidden=!0,document.body.classList.toggle("walking",ln)}function fu(){let i=1/0,t="01";for(let[e,[n,s]]of Object.entries(K.layout)){let r=Math.hypot(ct.cx-n,ct.cy-s);r<i&&(i=r,t=e)}return t}function ac(i=!0){if(!ln)return;ts();let t=cn.stop();ct.walking=ln=!1,ct.active=null,gu(),i&&(Ds(K.chapters[t.k]?.section||As(t.x,t.y).id),Dr({cx:t.x,cy:t.y,scale:xu()},!0))}function lc(i){!cc||!$e.renderer||(i=K.chapters[i]?.host||i,K.layout[i]||(i="01"),Nn.close(),_u(),So(null),ct.moving=!1,Fi.clear(),yo=null,cn??(cn=zd($e.renderer,$e.films,ct,{position(t,e,n){uu={x:t,y:e,id:n}},zone(t){Ds(t),Ur.select(t),_o.update(t)},read(t){Nn.story(t)},focus(t){cn.visit(t,!0)},interacted(){},exit:()=>cn.overview()})),ct.walking=ln=!0,$e.park(),gu(),cn.enter(i||"01"),ct.dirty=!0)}mu.onclick=()=>ln?ac():lc(ct.active||fu());gu();var Je=vt("#sides"),vu=vt("#districtToggle");function Fs(i=!1){if(Je.hidden!==!i){if(Je.hidden=!i,vu.setAttribute("aria-expanded",String(i)),i){let t=Je.querySelector("[aria-pressed=true]");t&&(Je.scrollLeft=t.offsetLeft+(t.offsetWidth-Je.clientWidth)/2)}ct.dirty=!0}}vu.onclick=()=>Fs(Je.hidden);var Lr=null,xo=!1;Je.addEventListener("pointerdown",i=>{xo=!1,i.pointerType==="mouse"&&i.button===0&&(Lr={id:i.pointerId,x:i.clientX,left:Je.scrollLeft})});Je.addEventListener("pointermove",i=>{if(!Lr||i.pointerId!==Lr.id||!(i.buttons&1))return;let t=i.clientX-Lr.x;!xo&&Math.abs(t)<5||(xo||Je.setPointerCapture(i.pointerId),xo=!0,Je.scrollLeft=Lr.left-t)});Je.addEventListener("click",i=>{xo&&(i.preventDefault(),i.stopPropagation())},!0);for(let i of["pointerup","pointercancel","lostpointercapture"])Je.addEventListener(i,()=>{Lr=null});Je.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Je.scrollLeft+=i.deltaY)},{passive:!1});os.addEventListener("pointerdown",()=>Fs(),{capture:!0,passive:!0});document.querySelector("header").addEventListener("click",i=>{vu.contains(i.target)||Fs()},!0);var A_=We.map(i=>{let t=document.createElement("button");return t.dataset.district=i,t.textContent=K.centers[i][3],t.onclick=()=>{Fs(),fp(i)},Je.append(t),t}),E_=Object.keys(K.layout).filter(i=>!Ci.has(i)).sort((i,t)=>Number(We.includes(t))-Number(We.includes(i))).map(i=>{let t=document.createElement("button"),e=We.includes(i),n=K.chapters[i].what;return t.className="pin"+(e?"":" detail"),t.innerHTML="<small>"+K.chapters[i].where+"</small><span>"+n+"</span>",t.dataset.pin=i,t.title=K.chapters[i].label,t.setAttribute("aria-label",i+" "+t.title),t.onclick=()=>Nr(i),T_.append(t),t}),Us=()=>Math.min((innerWidth-36)/4110,Math.max(174,innerHeight-168)/3240),Mo=()=>Math.max(.055,Us()*.947),bo=()=>Math.min(3.7,Math.max(1.72,innerHeight/286));function xu(){return Math.max(Us()*1.82,Math.min(Dn()?1.37:1.85,(innerWidth-18)/(Dn()?484:1108),(innerHeight-105)/646))}function yu(i=!1){if(i){let t=Math.max(Us()*1.86,Math.min(innerWidth/(Dn()?885:1500),(innerHeight-88)/1077));return{cx:2040,cy:1518+(Dn()?16:32)/t,scale:t}}return{cx:2040,cy:1625+19/Us(),scale:Us()}}function Ds(i){if(sd(i),ct.awake=i,i||document.body.classList.remove("night"),hu!==i){hu=i;for(let t of A_){let e=t.dataset.district===i;t.setAttribute("aria-pressed",String(e)),e&&Je.scrollTo({left:t.offsetLeft+t.offsetWidth/2-Je.clientWidth/2,behavior:pu.matches?"auto":"smooth"})}}}function fp(i,t=!1){if(ln){Nn.close(),cn.visit(i);return}let[e,n,s]=K.layout[i];Nn.close(),So(null),Ds(i);let r=i==="01"?yu(!0).scale:Math.min(xu(),innerWidth/(s*1.266));Dr({cx:e,cy:n+(Dn()?22:24)/r,scale:r},t),_o.update(i),Ur.select(i)}function Ns(){if(ln)return;ct.scale=as(ct.scale,Mo(),bo()),ct.cx=as(ct.cx,60,4020),ct.cy=as(ct.cy,72,3202);let{scale:i,cx:t,cy:e}=ct,n=i<=Us()*1.28;if(n&&!ct.moving&&!ct.capture&&!ct.reading&&Ds(null),!ct.moving&&!n&&!ct.capture&&!ct.reading){let r=ct.active?K.chapters[ct.active].section:As(t,e).id;_o.update(r,!Ni),Ds(r),Ur.select(r)}$e.place();let s=[];for(let r of E_){let o=r.dataset.pin,[a,c,l,f,h]=K.layout[o],u=K.chapters[o].section,p=We.includes(o),m=(f-t)*i+innerWidth*.5,v=(h-e)*i+innerHeight*.5,g=K.chapters[o],d=n||i*l<(Dn()?88:112),b=n&&Dn();if(r.hidden=ct.capture||!!ct.active||d&&!p||!p&&i*l<73||i*l>innerHeight*1.34,r.hidden)continue;let S=b?16:d?46:Math.min(Dn()?81:100,Math.max(g.where.length*5.17,g.what.length*6.14)+12);if(d&&(m=(a-t)*i+innerWidth*.5,v=(c-e)*i+innerHeight*.5+.285*i*l),m<S-5||m>innerWidth-S+5||v<(Dn()?119:81)||v>innerHeight-(Dn()?102:128)||s.some(([y,E,w])=>Math.abs(E-v)<(d?31:53)&&Math.abs(m-y)<S+w)){r.hidden=!0;continue}s.push([m,v,S]),r.style.left=m+"px",r.style.top=v+"px",r.firstElementChild.hidden=d,r.firstElementChild.textContent=g.where,r.lastElementChild.textContent=d?b?u:K.centers[o][3]:g.what,r.classList.toggle("simple",d),r.classList.remove("routeStop")}vt("#enlarge").disabled=i>=bo()-.001,vt("#reduce").disabled=i<=Mo()+.001,ct.dirty=!0}function So(i){if(Ci.has(i)&&(i=null),i!==ct.active){if(ct.active=i,document.body.classList.toggle("near",!!i),lp.hidden=!i,vt("#welcome").hidden=!!i,i){let t=K.chapters[i],e=t.section;lp.innerHTML='<div class="peektext"><span><b>'+e+"</b>"+t.where+" · "+t.what+'</span></div><button class="primary" id="story">'+Ne("diary")+"看日记</button>",vt("#story").onclick=()=>Nn.story(i),Ds(e),Ur.select(e)}ct.dirty=!0}}function _u(){clearTimeout(lu),Ni=null,rc=!1}function Dr(i,t=!1){_u(),pu.matches||t?(Object.assign(ct,i),ct.moving=!1,Ns()):(Ni={start:performance.now(),from:{cx:ct.cx,cy:ct.cy,scale:ct.scale},dest:i},ct.moving=!0)}function wo(i=!1,t=!1){if(Fs(),ln){Nn.close(),i?cn.visit("01",!0):cn.overview();return}Nn.close(),So(null),Ds(null),Je.scrollLeft=0,Dr(yu(i),t),rc=i?"start":"all"}function Nr(i,t=!1){if(Ci.has(i))return;if(!K.layout[i]){K.chapters[i]?.host&&(Nr(K.chapters[i].host,!0),Nn.story(i));return}if(ln){Nn.close(),cn.visit(i);return}let[e,n,s]=K.layout[i],r=innerWidth,o=innerHeight,a=as(Math.min((r-(Dn()?3:93))/(s*.926),Math.max(135,o-(Dn()?136:155))/(s*.879)),Mo(),bo());Nn.close(),So(i),Dr({cx:e,cy:n+(Dn()?51:14)/a,scale:a},t),$e.forceFilm(i)}function dp(i,t,e=1){let n=null,s=e;for(let r of Object.values($e.slots)){if(Ci.has(r.k))continue;let o=Math.hypot((i-r.px)/.465,(t-r.py)/.406)/r.pixels;o<s&&(s=o,n=r)}return n}function pp(){ct.moving=!1,ct.dirty=!0,clearTimeout(lu),lu=setTimeout(()=>{let i=dp(innerWidth/2,innerHeight/2,1.04);So(i&&i.pixels>Math.min(innerWidth,innerHeight)*.79&&ct.scale>xu()*1.08?i.k:null),Ns()},480)}function mp(i,t,e,n=!1){let s=as(e,Mo(),bo()),r=1/ct.scale-1/s,o={cx:ct.cx+(i-innerWidth/2)*r,cy:ct.cy+(t-innerHeight/2)*r,scale:s};Dr(o,n),n&&pp()}var gp=i=>{Fs(),ln?cn.zoom(i):mp(innerWidth/2,innerHeight/2,ct.scale*i,!0)};vt("#overview").onclick=()=>wo();vt("#brand").onclick=()=>wo(!0);vt("#enlarge").onclick=()=>gp(1.37);vt("#reduce").onclick=()=>gp(1/1.37);cc&&(vt("#begin").innerHTML="走进小城 "+Ne("next"));vt("#space").addEventListener("webglcontextlost",()=>{mu.hidden=!0,vt("#begin").innerHTML="靠近看看 "+Ne("next")});vt("#begin").onclick=()=>cc&&$e.renderer?lc(fu()):Nr(fu());vt("#catalogue").onclick=()=>Nn.menu();function du(i){ct.pause=i,ct.dirty=!0,$e.sync()}var Fi=new Map;function Mu(){if(!Fi.size)return null;let[[i,t],[e,n]=[i,t]]=[...Fi.values()];return{x:(i+e)*.5,y:(t+n)*.5,gap:Math.max(2,Math.hypot(i-e,t-n)),cx:ct.cx,cy:ct.cy,s:ct.scale}}os.addEventListener("pointerdown",i=>{if(ln){cn.press(i);return}i.button!==0||i.target.closest("button")||(_u(),os.setPointerCapture(i.pointerId),Fi.set(i.pointerId,[i.clientX,i.clientY]),yo=Mu(),oc=Fi.size>1,os.classList.add("hand"))});os.addEventListener("pointermove",i=>{if(ln){cn.drag(i);return}if(!Fi.has(i.pointerId)||!yo)return;Fi.set(i.pointerId,[i.clientX,i.clientY]);let t=Mu(),e=yo;!oc&&Math.hypot(e.x-t.x,e.y-t.y)<5||(oc=!0,ct.moving=!0,ct.scale=as(e.s*t.gap/e.gap,Mo(),bo()),ct.cx=e.cx+(e.x-innerWidth/2)/e.s-(t.x-innerWidth/2)/ct.scale,ct.cy=e.cy+(e.y-innerHeight/2)/e.s-(t.y-innerHeight/2)/ct.scale,Ns())});function C_(i){if(ln){cn.end(i);return}if(Fi.delete(i.pointerId)&&(yo=Mu(),!Fi.size)){if(os.classList.remove("hand"),!oc&&i.type==="pointerup"){let t=dp(i.clientX,i.clientY);if(t){ct.moving=!1,ct.active===t.k?Nn.story(t.k):Nr(t.k);return}}pp()}}for(let i of["pointerup","pointercancel","lostpointercapture"])os.addEventListener(i,C_);os.addEventListener("wheel",i=>{i.preventDefault();let t=as(i.deltaY*(i.deltaMode===1?16:1),-180,180);if(Fs(),ln){cn.zoom(Math.exp(-t*.0029),i.clientX,i.clientY);return}mp(i.clientX,i.clientY,ct.scale*Math.exp(-t*(i.ctrlKey?.009:.0027)),!0)},{passive:!1});addEventListener("finish-model",()=>{ct.dirty=!0});addEventListener("resize",()=>{if($e.updateSize(),ln){ct.dirty=!0;return}ct.reading||!vt("#drawer").hidden?Ns():rc?wo(rc==="start",!0):Ns()});document.addEventListener("visibilitychange",()=>{vo=0,$e.sync(),ct.dirty=!0});function vp(i){if(requestAnimationFrame(vp),document.hidden||vt("#lightbox").open){vo=0;return}if(!ct.pause&&vo&&(rs+=Math.min(.19,(i-vo)*.001)),vo=i,ln){if(!$e.renderer){ac();return}if(ct.dirty||i-sc>=(vt("#drawer").hidden?ct.pause?220:28:130)){sc=i,ct.dirty=!1;try{cn.tick(rs,i),_o.paint(rs,i,uu.x,uu.y,!0,!1)}catch(t){console.error(t),ac()}}return}if(Ni){let t=as((i-Ni.start)/664,0,1),e=1-(1-t)**3.2;for(let n of["scale","cx","cy"])ct[n]=Ni.from[n]+(Ni.dest[n]-Ni.from[n])*e;t>=1&&(Ni=null,ct.moving=!1),Ns()}if(ct.reading!==hp&&(hp=ct.reading,Ns()),ct.dirty||i-sc>=(ct.pause?490:32)){ct.dirty=!1,sc=i;let t=$e.slots["01"],e=ct.scale/yu(!0).scale;t.visible&&(!ct.active||ct.active==="01")&&e>=1/1.391&&Math.abs(t.px-innerWidth*.5)<innerWidth*.28?Na(t.px,t.py-t.pixels*.239,t.pixels*.473,ct,rs,e):ts();try{$e.tick(rs),_o.paint(rs,i,ct.cx,ct.cy,!1,ct.scale<=Us()*1.29)}catch(n){console.error("场景临时切换到平面模式",n),$e.fail()}}}window.exhibit={info:()=>({...$e.info(),music:Ur.info(),birthday:od(),walk:ln?cn.log():null,district:hu}),walk:lc,exitWalk:ac,roam:(i,t,e)=>cn?.roam(i,t,e),focus:Nr,reset:wo,pause:du,area:fp,story:Nn.story,shot(i,t,e){ct.capture&&(ct.noMedia=!0,Dr({cx:i,cy:t,scale:e},!0))},at(i){du(!0),rs=i,$e.tick(i)}};du(ct.pause);wo(!0,!0);var cu=new URLSearchParams(location.search).get("walk"),R_=new URLSearchParams(location.search).has("flat");cc&&!R_&&lc(cu&&K.layout[cu]?cu:"01");var Ls=vt("#guide"),I_=vt("#guideStart");function up(){!Ls||Ls.hidden||(Ls.hidden=!0,Ur.info().enabled||vt("#music").click(),window.dispatchEvent(new Event("start-tour")))}Ls&&!ct.capture&&(Ls.hidden=!1,I_.onclick=up,Ls.onclick=i=>{i.target===Ls&&up()});document.documentElement.classList.remove("directStreet");requestAnimationFrame(vp);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
