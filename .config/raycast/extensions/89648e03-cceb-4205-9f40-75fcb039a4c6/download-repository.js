"use strict";var Rt=Object.create;var Z=Object.defineProperty;var At=Object.getOwnPropertyDescriptor;var Pt=Object.getOwnPropertyNames;var Et=Object.getPrototypeOf,Ct=Object.prototype.hasOwnProperty;var J=(t,a)=>()=>{try{return a||t((a={exports:{}}).exports,a),a.exports}catch(e){throw a=0,e}},ft=(t,a)=>{for(var e in a)Z(t,e,{get:a[e],enumerable:!0})},xe=(t,a,e,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let n of Pt(a))!Ct.call(t,n)&&n!==e&&Z(t,n,{get:()=>a[n],enumerable:!(r=At(a,n))||r.enumerable});return t};var T=(t,a,e)=>(e=t!=null?Rt(Et(t)):{},xe(a||!t||!t.__esModule?Z(e,"default",{value:t,enumerable:!0}):e,t)),Dt=t=>xe(Z({},"__esModule",{value:!0}),t);var He=J((ir,Ge)=>{Ge.exports=ee;function ee(){this.pending=0,this.max=1/0,this.listeners=[],this.waiting=[],this.error=null}ee.prototype.go=function(t){this.pending<this.max?ke(this,t):this.waiting.push(t)};ee.prototype.wait=function(t){this.pending===0?t(this.error):this.listeners.push(t)};ee.prototype.hold=function(){return ze(this)};function ze(t){t.pending+=1;var a=!1;return e;function e(n){if(a)throw new Error("callback called twice");if(a=!0,t.error=t.error||n,t.pending-=1,t.waiting.length>0&&t.pending<t.max)ke(t,t.waiting.shift());else if(t.pending===0){var o=t.listeners;t.listeners=[],o.forEach(r)}}function r(n){n(t.error)}}function ke(t,a){a(ze(t))}});var We=J(be=>{var de=require("fs"),Se=require("util"),Qe=require("stream"),$e=Qe.Readable,Na=Qe.PassThrough,Fa=He(),te=require("events").EventEmitter;be.BufferSlicer=N;be.FdSlicer=q;Se.inherits(q,te);function q(t){te.call(this),this.fd=t,this.pend=new Fa,this.pend.max=1,this.refCount=0}q.prototype.read=function(t,a,e,r,n){var o=this;o.pend.go(function(i){de.read(o.fd,t,a,e,r,function(s,l,y){i(),n(s,l,y)})})};q.prototype.createReadStream=function(t){return new $(this,t)};q.prototype.ref=function(){this.refCount+=1};q.prototype.unref=function(){var t=this;if(t.refCount-=1,t.refCount<0)throw new Error("invalid unref");if(t.refCount>0)return;de.close(t.fd,a);function a(e){e?t.emit("error",e):t.emit("close")}};Se.inherits($,$e);function $(t,a){a=a||{},$e.call(this,a),this.context=t,this.context.ref(),this.start=a.start||0,this.endOffset=a.end,this.pos=this.start}$.prototype._read=function(t){var a=this,e=Math.min(a._readableState.highWaterMark,t);if(a.endOffset!=null&&(e=Math.min(e,a.endOffset-a.pos)),e<=0){a.push(null),this._cleanup();return}a.context.pend.go(function(r){var n=Buffer.allocUnsafe(e);de.read(a.context.fd,n,0,e,a.pos,function(o,i){o?a.destroy(o):i===0?(a.push(null),a._cleanup()):(a.pos+=i,a.push(n.slice(0,i))),r()})})};$.prototype._destroy=function(t,a){this._cleanup(),a(t)};$.prototype._cleanup=function(){this.context!=null&&(this.context.unref(),this.context=null)};Se.inherits(N,te);function N(t){te.call(this),this.refCount=0,this.buffer=t}N.prototype.read=function(t,a,e,r,n){if(!(0<=a&&a<=t.length))throw new RangeError("offset outside buffer: 0 <= "+a+" <= "+t.length);if(r<0)throw new RangeError("position is negative: "+r);if(a+e>t.length&&(e=t.length-a),r+e>this.buffer.length&&(e=this.buffer.length-r),e<=0){setImmediate(function(){n(null,0)});return}this.buffer.copy(t,a,r,r+e),setImmediate(function(){n(null,e)})};N.prototype.createReadStream=function(t){t=t||{};var a=new Na(t);a.start=t.start||0,a.endOffset=t.end,a.pos=a.endOffset||this.buffer.length;for(var e=this.buffer.slice(a.start,a.pos),r=65536,n=0;;){var o=n+r;if(o>=e.length){n<e.length&&a.write(e.slice(n,e.length));break}a.write(e.slice(n,o)),n=o}return a.end(),a};N.prototype.ref=function(){this.refCount+=1};N.prototype.unref=function(){if(this.refCount-=1,this.refCount<0)throw new Error("invalid unref")}});var Ye=J((sr,Ke)=>{var ja=new Int32Array([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117]);function za(t){let a=-1;for(let e of t)a=ja[(a^e)&255]^a>>>8;return(a^-1)>>>0}Ke.exports=za});var ut=J(m=>{var Ie=require("fs"),Me=require("zlib"),Ze=We(),ne=require("util"),oe=require("events").EventEmitter,Je=require("stream").Transform,me=require("stream").PassThrough,ka=require("stream").Writable,Ga=typeof Me.crc32=="function"?Me.crc32:Ye();m.open=Xe;m.fromFd=Re;m.fromBuffer=et;m.fromRandomAccessReader=ie;m.openPromise=Ha;m.fromFdPromise=Qa;m.fromBufferPromise=$a;m.fromRandomAccessReaderPromise=Wa;m.dosDateTimeToDate=rt;m.getFileNameLowLevel=nt;m.validateFileName=ot;m.parseExtraFields=it;m.ZipFile=A;m.Entry=z;m.LocalFileHeader=at;m.RandomAccessReader=w;function Ha(t,a){return new Promise((e,r)=>{Xe(t,{...a,lazyEntries:!0},function(n,o){if(n)return r(n);e(o)})})}function Qa(t,a){return new Promise((e,r)=>{Re(t,{...a,lazyEntries:!0},function(n,o){if(n)return r(n);e(o)})})}function $a(t,a){return new Promise((e,r)=>{et(t,{...a,lazyEntries:!0},function(n,o){if(n)return r(n);e(o)})})}function Wa(t,a,e){return new Promise((r,n)=>{ie(t,a,{...e,lazyEntries:!0},function(o,i){if(o)return n(o);r(i)})})}function Xe(t,a,e){typeof a=="function"&&(e=a,a=null),a==null&&(a={}),a.autoClose==null&&(a.autoClose=!0),a.lazyEntries==null&&(a.lazyEntries=!1),a.decodeStrings==null&&(a.decodeStrings=!0),a.validateEntrySizes==null&&(a.validateEntrySizes=!0),a.strictFileNames==null&&(a.strictFileNames=!1),e==null&&(e=re),Ie.open(t,"r",function(r,n){if(r)return e(r);Re(n,a,function(o,i){o&&Ie.close(n,re),e(o,i)})})}function Re(t,a,e){typeof a=="function"&&(e=a,a=null),a==null&&(a={}),a.autoClose==null&&(a.autoClose=!1),a.lazyEntries==null&&(a.lazyEntries=!1),a.decodeStrings==null&&(a.decodeStrings=!0),a.validateEntrySizes==null&&(a.validateEntrySizes=!0),a.strictFileNames==null&&(a.strictFileNames=!1),e==null&&(e=re),Ie.fstat(t,function(r,n){if(r)return e(r);var o=new Ze.FdSlicer(t);ie(o,n.size,a,e)})}function et(t,a,e){typeof a=="function"&&(e=a,a=null),a==null&&(a={}),a.autoClose=!1,a.lazyEntries==null&&(a.lazyEntries=!1),a.decodeStrings==null&&(a.decodeStrings=!0),a.validateEntrySizes==null&&(a.validateEntrySizes=!0),a.strictFileNames==null&&(a.strictFileNames=!1);var r=new Ze.BufferSlicer(t);ie(r,t.length,a,e)}function ie(t,a,e,r){typeof e=="function"&&(r=e,e=null),e==null&&(e={}),e.autoClose==null&&(e.autoClose=!0),e.lazyEntries==null&&(e.lazyEntries=!1),e.decodeStrings==null&&(e.decodeStrings=!0);var n=!!e.decodeStrings;if(e.validateEntrySizes==null&&(e.validateEntrySizes=!0),e.strictFileNames==null&&(e.strictFileNames=!1),r==null&&(r=re),typeof a!="number")throw new Error("expected totalSize parameter to be a number");if(a>Number.MAX_SAFE_INTEGER)throw new Error("zip file too large. only file sizes up to 2^52 are supported due to JavaScript's Number type being an IEEE 754 double.");t.ref();var o=22,i=20,s=65535,l=Math.min(i+o+s,a),y=U(l),p=a-y.length;j(t,y,0,l,p,function(S){if(S)return r(S);for(var c=l-o;c>=0;c-=1)if(y.readUInt32LE(c)===101010256){var d=y.subarray(c),M=d.readUInt16LE(4),I=d.readUInt16LE(10),R=d.readUInt32LE(16),g=d.readUInt16LE(20),C=d.length-o;if(g!==C)return r(new Error("Invalid comment length. Expected: "+C+". Found: "+g+". Are there extra bytes at the end of the file? Or is the end of central dir signature `PK\u263A\u263B` in the comment?"));var P=n?ae(d.subarray(22),!1):d.subarray(22);if(c-i>=0&&y.readUInt32LE(c-i)===117853008){var V=y.subarray(c-i,c-i+i),f=F(V,8),h=U(56);return j(t,h,0,h.length,f,function(O){return O?r(O):h.readUInt32LE(0)!==101075792?r(new Error("invalid zip64 end of central directory record signature")):(M=h.readUInt32LE(16),M!==0?r(new Error("multi-disk zip files are not supported: found disk number: "+M)):(I=F(h,32),R=F(h,48),r(null,new A(t,R,a,I,P,e.autoClose,e.lazyEntries,n,e.validateEntrySizes,e.strictFileNames))))})}return M!==0?r(new Error("multi-disk zip files are not supported: found disk number: "+M)):r(null,new A(t,R,a,I,P,e.autoClose,e.lazyEntries,n,e.validateEntrySizes,e.strictFileNames))}r(new Error("End of central directory record signature not found. Either not a zip file, or file is truncated."))})}ne.inherits(A,oe);function A(t,a,e,r,n,o,i,s,l,y){var p=this;oe.call(p),p.reader=t,p.reader.on("error",function(S){tt(p,S)}),p.reader.once("close",function(){p.emit("close")}),p.readEntryCursor=a,p.fileSize=e,p.entryCount=r,p.comment=n,p.entriesRead=0,p.autoClose=!!o,p.lazyEntries=!!i,p.decodeStrings=!!s,p.validateEntrySizes=!!l,p.strictFileNames=!!y,p.isOpen=!0,p.emittedError=!1,p.hasEachEntryBeenCalled=!1,p.lazyEntries||p._readEntry()}A.prototype.close=function(){this.isOpen&&(this.isOpen=!1,this.reader.unref())};function x(t,a){t.autoClose&&t.close(),tt(t,a)}function tt(t,a){t.emittedError||(t.emittedError=!0,t.emit("error",a))}A.prototype.readEntry=function(){if(!this.lazyEntries)throw new Error("readEntry() called without lazyEntries:true");this._readEntry()};A.prototype._readEntry=function(){var t=this;if(t.entryCount===t.entriesRead){setImmediate(function(){t.autoClose&&t.close(),!t.emittedError&&t.emit("end")});return}if(!t.emittedError){var a=U(46);j(t.reader,a,0,a.length,t.readEntryCursor,function(e){if(e)return x(t,e);if(!t.emittedError){var r=new z,n=a.readUInt32LE(0);if(n!==33639248)return x(t,new Error("invalid central directory file header signature: 0x"+n.toString(16)));if(r.versionMadeBy=a.readUInt16LE(4),r.versionNeededToExtract=a.readUInt16LE(6),r.generalPurposeBitFlag=a.readUInt16LE(8),r.compressionMethod=a.readUInt16LE(10),r.lastModFileTime=a.readUInt16LE(12),r.lastModFileDate=a.readUInt16LE(14),r.crc32=a.readUInt32LE(16),r.compressedSize=a.readUInt32LE(20),r.uncompressedSize=a.readUInt32LE(24),r.fileNameLength=a.readUInt16LE(28),r.extraFieldLength=a.readUInt16LE(30),r.fileCommentLength=a.readUInt16LE(32),r.internalFileAttributes=a.readUInt16LE(36),r.externalFileAttributes=a.readUInt32LE(38),r.relativeOffsetOfLocalHeader=a.readUInt32LE(42),r.generalPurposeBitFlag&64)return x(t,new Error("strong encryption is not supported"));t.readEntryCursor+=46,a=U(r.fileNameLength+r.extraFieldLength+r.fileCommentLength),j(t.reader,a,0,a.length,t.readEntryCursor,function(o){if(o)return x(t,o);if(!t.emittedError){r.fileNameRaw=a.subarray(0,r.fileNameLength);var i=r.fileNameLength+r.extraFieldLength;r.extraFieldRaw=a.subarray(r.fileNameLength,i),r.fileCommentRaw=a.subarray(i,i+r.fileCommentLength);try{r.extraFields=it(r.extraFieldRaw)}catch(I){return x(t,I)}if(t.decodeStrings){var s=(r.generalPurposeBitFlag&2048)!==0;r.fileComment=ae(r.fileCommentRaw,s),r.fileName=nt(r.generalPurposeBitFlag,r.fileNameRaw,r.extraFields,t.strictFileNames);var l=ot(r.fileName);if(l!=null)return x(t,new Error(l))}else r.fileComment=r.fileCommentRaw,r.fileName=r.fileNameRaw;r.comment=r.fileComment,t.readEntryCursor+=a.length,t.entriesRead+=1;for(var y=0;y<r.extraFields.length;y++){var p=r.extraFields[y];if(p.id===1){var S=p.data,c=0;if(r.uncompressedSize===4294967295){if(c+8>S.length)return x(t,new Error("zip64 extended information extra field does not include uncompressed size"));r.uncompressedSize=F(S,c),c+=8}if(r.compressedSize===4294967295){if(c+8>S.length)return x(t,new Error("zip64 extended information extra field does not include compressed size"));r.compressedSize=F(S,c),c+=8}if(r.relativeOffsetOfLocalHeader===4294967295){if(c+8>S.length)return x(t,new Error("zip64 extended information extra field does not include relative header offset"));r.relativeOffsetOfLocalHeader=F(S,c),c+=8}break}}if(t.validateEntrySizes&&r.compressionMethod===0){var d=r.uncompressedSize;if(r.isEncrypted()&&(d+=12),r.compressedSize!==d){var M="compressed/uncompressed size mismatch for stored file: "+r.compressedSize+" != "+r.uncompressedSize;return x(t,new Error(M))}}t.emit("entry",r),t.lazyEntries||t._readEntry()}})}})}};A.prototype.eachEntry=function(){let t=this;if(!t.lazyEntries)throw new Error("eachEntry() requires lazyEntries: true");if(t.hasEachEntryBeenCalled)throw new Error("eachEntry() must only be called once per ZipFile");t.hasEachEntryBeenCalled=!0;let a=null;t.on("entry",r),t.on("end",n),t.on("error",o);function e(){t.removeListener("entry",r),t.removeListener("end",n),t.removeListener("error",o),t.autoClose&&t.close()}function r(i){let{resolve:s}=a;a=null,s({value:i})}function n(){let{resolve:i}=a;a=null,e(),i({done:!0})}function o(i){let{reject:s}=a;a=null,e(),s(i)}return{[Symbol.asyncIterator](){return this},next(){let i=new Promise((s,l)=>{if(a!=null)throw new Error("next() called before previous Promise was resolved.");a={resolve:s,reject:l}});return t.readEntry(),i},return(i){return e(),Promise.resolve({done:!0,value:i})},throw(i){return e(),Promise.reject(i)}}};A.prototype.openReadStream=function(t,a,e){var r=this,n=0,o=t.compressedSize;if(e==null&&(e=a,a=null),a==null)a={};else{if(a.decodeFileData===!1){if(a.decrypt!=null)throw new Error("cannot use options.decrypt when options.decodeFileData === false");if(a.decompress!=null)throw new Error("cannot use options.decompress when options.decodeFileData === false")}else{if(a.decrypt!=null){if(!t.isEncrypted())throw new Error("options.decrypt can only be specified for encrypted entries. See also option decodeFileData.");if(a.decrypt!==!1)throw new Error("invalid options.decrypt value: "+a.decrypt);if(t.isCompressed()&&a.decompress!==!1)throw new Error("entry is encrypted and compressed, and options.decompress !== false. See also option decodeFileData.")}if(a.decompress!=null){if(!t.isCompressed())throw new Error("options.decompress can only be specified for compressed entries. See also option decodeFileData.");if(!(a.decompress===!1||a.decompress===!0))throw new Error("invalid options.decompress value: "+a.decompress);s=a.decompress}}if(a.start!=null){if(n=a.start,n<0)throw new Error("options.start < 0");if(n>t.compressedSize)throw new Error("options.start > entry.compressedSize")}if(a.end!=null){if(o=a.end,o<0)throw new Error("options.end < 0");if(o>t.compressedSize)throw new Error("options.end > entry.compressedSize");if(o<n)throw new Error("options.end < options.start")}}var i=a.decodeFileData===!1||(t.compressionMethod===0||t.compressionMethod===8&&a.decompress===!1)&&(!t.isEncrypted()||a.decrypt===!1);if((a.start!=null||a.end!=null)&&!i)throw new Error("start/end range require options.decodeFileData === false for non-trivial encoded entries.");if(!r.isOpen)return e(new Error("closed"));if(t.isEncrypted()&&!i&&a.decrypt!==!1)return e(new Error("entry is encrypted, and options.decodeFileData !== false"));var s;if(i)s=!1;else if(t.compressionMethod===8)s=a.decodeFileData!==!0;else return e(new Error("unsupported compression method: "+t.compressionMethod));r.readLocalFileHeader(t,{minimal:!0},function(l,y){if(l)return e(l);r.openReadStreamLowLevel(y.fileDataStart,t.compressedSize,n,o,s,t.uncompressedSize,e)})};A.prototype.openReadStreamLowLevel=function(t,a,e,r,n,o,i){var s=this,l=t+a,y=s.reader.createReadStream({start:t+e,end:t+r}),p=y;if(n){var S=!1,c=Me.createInflateRaw();y.on("error",function(d){setImmediate(function(){S||c.emit("error",d)})}),y.pipe(c),s.validateEntrySizes?(p=new W(o),c.on("error",function(d){setImmediate(function(){S||p.emit("error",d)})}),c.pipe(p)):p=c,ge(p,function(){S=!0,c!==p&&c.unpipe(p),y.unpipe(c),y.destroy()})}i(null,p)};A.prototype.readLocalFileHeader=function(t,a,e){var r=this;e==null&&(e=a,a=null),a==null&&(a={}),r.reader.ref();var n=U(30);j(r.reader,n,0,n.length,t.relativeOffsetOfLocalHeader,function(o){try{if(o)return e(o);var i=n.readUInt32LE(0);if(i!==67324752)return e(new Error("invalid local file header signature: 0x"+i.toString(16)));var s=n.readUInt16LE(26),l=n.readUInt16LE(28),y=t.relativeOffsetOfLocalHeader+30+s+l;if(y+t.compressedSize>r.fileSize)return e(new Error("file data overflows file bounds: "+y+" + "+t.compressedSize+" > "+r.fileSize));if(a.minimal)return e(null,{fileDataStart:y});var p=new at;p.fileDataStart=y,p.versionNeededToExtract=n.readUInt16LE(4),p.generalPurposeBitFlag=n.readUInt16LE(6),p.compressionMethod=n.readUInt16LE(8),p.lastModFileTime=n.readUInt16LE(10),p.lastModFileDate=n.readUInt16LE(12),p.crc32=n.readUInt32LE(14),p.compressedSize=n.readUInt32LE(18),p.uncompressedSize=n.readUInt32LE(22),p.fileNameLength=s,p.extraFieldLength=l,n=U(s+l),r.reader.ref(),j(r.reader,n,0,n.length,t.relativeOffsetOfLocalHeader+30,function(S){try{return S?e(S):(p.fileName=n.subarray(0,s),p.extraField=n.subarray(s),e(null,p))}finally{r.reader.unref()}})}finally{r.reader.unref()}})};A.prototype.openReadStreamPromise=function(t,a){return new Promise((e,r)=>{this.openReadStream(t,a,function(n,o){if(n)return r(n);e(o)})})};A.prototype.openReadStreamLowLevelPromise=function(t,a,e,r,n,o){return new Promise((i,s)=>{this.openReadStream(t,a,e,r,n,o,function(l,y){if(l)return s(l);i(y)})})};A.prototype.readLocalFileHeaderPromise=function(t,a){return new Promise((e,r)=>{this.readLocalFileHeader(t,a,function(n,o){if(n)return r(n);e(o)})})};function z(){}z.prototype.getLastModDate=function(t){if(t==null&&(t={}),!t.forceDosFormat)for(var a=0;a<this.extraFields.length;a++){var e=this.extraFields[a];if(e.id===21589){var r=e.data;if(r.length<5)continue;var n=r[0],o=1;if(!(n&o))continue;var i=r.readInt32LE(1);return new Date(i*1e3)}else if(e.id===10){var r=e.data;if(r.length!==32||r.readUInt16LE(4)!==1||r.readUInt16LE(6)!==24)continue;var s=r.readUInt32LE(8)+4294967296*r.readInt32LE(12),l=s/1e4-116444736e5;return new Date(l)}}return rt(this.lastModFileDate,this.lastModFileTime,t.timezone)};z.prototype.canDecodeFileData=function(){return!this.isEncrypted()&&(this.compressionMethod===0||this.compressionMethod===8)};z.prototype.isEncrypted=function(){return(this.generalPurposeBitFlag&1)!==0};z.prototype.isCompressed=function(){return this.compressionMethod===8};function at(){}function rt(t,a,e){var r=t&31,n=(t>>5&15)-1,o=(t>>9&127)+1980,i=0,s=(a&31)*2,l=a>>5&63,y=a>>11&31;if(e==null||e==="local")return new Date(o,n,r,y,l,s,i);if(e==="UTC")return new Date(Date.UTC(o,n,r,y,l,s,i));throw new Error("unrecognized options.timezone: "+options.timezone)}function nt(t,a,e,r){for(var n=null,o=0;o<e.length;o++){var i=e[o];if(i.id===28789){if(i.data.length<6||i.data.readUInt8(0)!==1)continue;var s=i.data.readUInt32LE(1);if(Ga(a)!==s)continue;n=ae(i.data.subarray(5),!0);break}}if(n==null){var l=(t&2048)!==0;n=ae(a,l)}return r||(n=n.replace(/\\/g,"/")),n}function ot(t){return t.indexOf("\\")!==-1?"invalid characters in fileName: "+t:/^[a-zA-Z]:/.test(t)||/^\//.test(t)?"absolute path: "+t:t.split("/").indexOf("..")!==-1?"invalid relative path: "+t:null}function it(t){for(var a=[],e=0;e<t.length-3;){var r=t.readUInt16LE(e+0),n=t.readUInt16LE(e+2),o=e+4,i=o+n;if(i>t.length)throw new Error("extra field length exceeds extra field buffer size");var s=t.subarray(o,i);a.push({id:r,data:s}),e=i}return a}function j(t,a,e,r,n,o){if(r===0)return setImmediate(function(){o(null,U(0))});t.read(a,e,r,n,function(i,s){if(i)return o(i);if(s<r)return o(new Error("unexpected EOF"));o()})}ne.inherits(W,Je);function W(t){Je.call(this),this.actualByteCount=0,this.expectedByteCount=t}W.prototype._transform=function(t,a,e){if(this.actualByteCount+=t.length,this.actualByteCount>this.expectedByteCount){var r="too many bytes in the stream. expected "+this.expectedByteCount+". got at least "+this.actualByteCount;return e(new Error(r))}e(null,t)};W.prototype._flush=function(t){if(this.actualByteCount<this.expectedByteCount){var a="not enough bytes in the stream. expected "+this.expectedByteCount+". got only "+this.actualByteCount;return t(new Error(a))}t()};ne.inherits(w,oe);function w(){oe.call(this),this.refCount=0}w.prototype.ref=function(){this.refCount+=1};w.prototype.unref=function(){var t=this;if(t.refCount-=1,t.refCount>0)return;if(t.refCount<0)throw new Error("invalid unref");t.close(a);function a(e){if(e)return t.emit("error",e);t.emit("close")}};w.prototype.createReadStream=function(t){t==null&&(t={});var a=t.start,e=t.end;if(a===e){var r=new me;return setImmediate(function(){r.end()}),r}var n=this._readStreamForRange(a,e),o=!1,i=new ue(this);n.on("error",function(l){setImmediate(function(){o||i.emit("error",l)})}),ge(i,function(){n.unpipe(i),i.unref(),n.destroy()});var s=new W(e-a);return i.on("error",function(l){setImmediate(function(){o||s.emit("error",l)})}),ge(s,function(){o=!0,i.unpipe(s),i.destroy()}),n.pipe(i).pipe(s)};w.prototype._readStreamForRange=function(t,a){throw new Error("not implemented")};w.prototype.read=function(t,a,e,r,n){var o=this.createReadStream({start:r,end:r+e}),i=new ka,s=0;i._write=function(l,y,p){l.copy(t,a+s,0,l.length),s+=l.length,p()},i.on("finish",n),o.on("error",function(l){n(l)}),o.pipe(i)};w.prototype.close=function(t){setImmediate(t)};ne.inherits(ue,me);function ue(t){me.call(this),this.context=t,this.context.ref(),this.unreffedYet=!1}ue.prototype._flush=function(t){this.unref(),t()};ue.prototype.unref=function(t){this.unreffedYet||(this.unreffedYet=!0,this.context.unref())};var Ka="\0\u263A\u263B\u2665\u2666\u2663\u2660\u2022\u25D8\u25CB\u25D9\u2642\u2640\u266A\u266B\u263C\u25BA\u25C4\u2195\u203C\xB6\xA7\u25AC\u21A8\u2191\u2193\u2192\u2190\u221F\u2194\u25B2\u25BC !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~\u2302\xC7\xFC\xE9\xE2\xE4\xE0\xE5\xE7\xEA\xEB\xE8\xEF\xEE\xEC\xC4\xC5\xC9\xE6\xC6\xF4\xF6\xF2\xFB\xF9\xFF\xD6\xDC\xA2\xA3\xA5\u20A7\u0192\xE1\xED\xF3\xFA\xF1\xD1\xAA\xBA\xBF\u2310\xAC\xBD\xBC\xA1\xAB\xBB\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255D\u255C\u255B\u2510\u2514\u2534\u252C\u251C\u2500\u253C\u255E\u255F\u255A\u2554\u2569\u2566\u2560\u2550\u256C\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256B\u256A\u2518\u250C\u2588\u2584\u258C\u2590\u2580\u03B1\xDF\u0393\u03C0\u03A3\u03C3\xB5\u03C4\u03A6\u0398\u03A9\u03B4\u221E\u03C6\u03B5\u2229\u2261\xB1\u2265\u2264\u2320\u2321\xF7\u2248\xB0\u2219\xB7\u221A\u207F\xB2\u25A0\xA0";function ae(t,a){if(a)return t.toString("utf8");for(var e="",r=0;r<t.length;r++)e+=Ka[t[r]];return e}function F(t,a){var e=t.readUInt32LE(a),r=t.readUInt32LE(a+4);return r*4294967296+e}var U;typeof Buffer.allocUnsafe=="function"?U=function(t){return Buffer.allocUnsafe(t)}:U=function(t){return new Buffer(t)};function ge(t,a){typeof t.destroy=="function"?t._destroy=function(e,r){a(),r?.(e)}:t.destroy=a}function re(t){if(t)throw t}});var Xa={};ft(Xa,{default:()=>Ja});module.exports=Dt(Xa);var Pe=T(require("fs")),bt=T(require("os")),Ee=T(require("path")),b=require("@raycast/api"),B=require("react");var Oe=require("@octokit/rest"),Le=require("@raycast/api"),Ve=require("@raycast/utils"),qe=require("graphql-request");var u=T(require("graphql-tag")),H=u.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,xt=u.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${H}
`,D=u.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Q=u.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${D}
`,X=u.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${Q}
  ${H}
  ${D}
`,Ut=u.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${Q}
  ${H}
  ${D}
`,Ue=u.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,ve=u.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,_e=u.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,vt=u.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,he=u.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${Q}
  ${vt}
`,Te=u.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${H}
  ${Q}
  ${D}
`,_t=u.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    reviews(first: 10, states: [PENDING, APPROVED, CHANGES_REQUESTED]) {
      totalCount
      nodes {
        state
        author {
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${H}
  ${Q}
  ${D}
`,ht=u.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,we=u.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,le=u.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,Tt=u.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,wt=u.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,Bt=u.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ot=u.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Lt=u.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${xt}
`,Vt=u.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,qt=u.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${D}
`,Nt=u.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Ft=u.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ut}
`,jt=u.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${X}
`,zt=u.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${X}
`,kt=u.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Gt=u.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Ht=u.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Qt=u.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,$t=u.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Wt=u.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${X}
`,Kt=u.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Ue}
`,Yt=u.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${ve}
`,Zt=u.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Ue}
  ${ve}
`,Jt=u.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${_e}
`,Xt=u.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${_e}
`,ea=u.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,ta=u.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${he}
`,aa=u.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Te}
`,ra=u.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${_t}
`,na=u.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${D}
`,oa=u.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,ia=u.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${ht}
`,ua=u.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,sa=u.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,pa=u.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,la=u.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,ya=u.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,ca=u.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,da=u.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Sa=u.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,ba=u.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Ia=u.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Ma=u.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,ga=u.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,ma=u.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ra=u.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Aa=u.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${Te}
`,Pa=u.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${le}
`,Ea=u.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${le}
`,Ca=u.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,fa=u.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,Da=u.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${we}
  ${D}
`,xa=u.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${we}
`,Ua=u.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${X}
`,va=u.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${Tt}
`,_a=u.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,ha=u.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ta=u.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${le}
`,wa=u.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${D}
  ${he}
`,Ba=u.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${D}
`,Oa=u.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,La=(t,a,e,r)=>t();function Be(t,a=La){return{createLinkedBranch(e,r,n){return a(o=>t.request({document:wt,variables:e,requestHeaders:{...r,...o},signal:n}),"createLinkedBranch","mutation",e)},createRef(e,r,n){return a(o=>t.request({document:Bt,variables:e,requestHeaders:{...r,...o},signal:n}),"createRef","mutation",e)},deleteLinkedBranch(e,r,n){return a(o=>t.request({document:Ot,variables:e,requestHeaders:{...r,...o},signal:n}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,n){return a(o=>t.request({document:Lt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,n){return a(o=>t.request({document:Vt,variables:e,requestHeaders:{...r,...o},signal:n}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,n){return a(o=>t.request({document:qt,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,n){return a(o=>t.request({document:Nt,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,n){return a(o=>t.request({document:Ft,variables:e,requestHeaders:{...r,...o},signal:n}),"issueDetails","query",e)},searchIssues(e,r,n){return a(o=>t.request({document:jt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchIssues","query",e)},issueByNumber(e,r,n){return a(o=>t.request({document:zt,variables:e,requestHeaders:{...r,...o},signal:n}),"issueByNumber","query",e)},closeIssue(e,r,n){return a(o=>t.request({document:kt,variables:e,requestHeaders:{...r,...o},signal:n}),"closeIssue","mutation",e)},reopenIssue(e,r,n){return a(o=>t.request({document:Gt,variables:e,requestHeaders:{...r,...o},signal:n}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,n){return a(o=>t.request({document:Ht,variables:e,requestHeaders:{...r,...o},signal:n}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,n){return a(o=>t.request({document:Qt,variables:e,requestHeaders:{...r,...o},signal:n}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,n){return a(o=>t.request({document:$t,variables:e,requestHeaders:{...r,...o},signal:n}),"addIssueToProject","mutation",e)},createIssue(e,r,n){return a(o=>t.request({document:Wt,variables:e,requestHeaders:{...r,...o},signal:n}),"createIssue","mutation",e)},searchIssueMentions(e,r,n){return a(o=>t.request({document:Kt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,n){return a(o=>t.request({document:Yt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,n){return a(o=>t.request({document:Zt,variables:e,requestHeaders:{...r,...o},signal:n}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,n){return a(o=>t.request({document:Jt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,n){return a(o=>t.request({document:Xt,variables:e,requestHeaders:{...r,...o},signal:n}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,n){return a(o=>t.request({document:ea,variables:e,requestHeaders:{...r,...o},signal:n}),"changeProjectStatus","mutation",e)},projectDetails(e,r,n){return a(o=>t.request({document:ta,variables:e,requestHeaders:{...r,...o},signal:n}),"projectDetails","query",e)},searchPullRequests(e,r,n){return a(o=>t.request({document:aa,variables:e,requestHeaders:{...r,...o},signal:n}),"searchPullRequests","query",e)},pullRequestDetails(e,r,n){return a(o=>t.request({document:ra,variables:e,requestHeaders:{...r,...o},signal:n}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,n){return a(o=>t.request({document:na,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,n){return a(o=>t.request({document:oa,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,n){return a(o=>t.request({document:ia,variables:e,requestHeaders:{...r,...o},signal:n}),"pullRequestCommits","query",e)},closePullRequest(e,r,n){return a(o=>t.request({document:ua,variables:e,requestHeaders:{...r,...o},signal:n}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,n){return a(o=>t.request({document:sa,variables:e,requestHeaders:{...r,...o},signal:n}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,n){return a(o=>t.request({document:pa,variables:e,requestHeaders:{...r,...o},signal:n}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,n){return a(o=>t.request({document:la,variables:e,requestHeaders:{...r,...o},signal:n}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,n){return a(o=>t.request({document:ya,variables:e,requestHeaders:{...r,...o},signal:n}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,n){return a(o=>t.request({document:ca,variables:e,requestHeaders:{...r,...o},signal:n}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,n){return a(o=>t.request({document:da,variables:e,requestHeaders:{...r,...o},signal:n}),"addPullRequestToProject","mutation",e)},requestReview(e,r,n){return a(o=>t.request({document:Sa,variables:e,requestHeaders:{...r,...o},signal:n}),"requestReview","mutation",e)},mergePullRequest(e,r,n){return a(o=>t.request({document:ba,variables:e,requestHeaders:{...r,...o},signal:n}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,n){return a(o=>t.request({document:Ia,variables:e,requestHeaders:{...r,...o},signal:n}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,n){return a(o=>t.request({document:Ma,variables:e,requestHeaders:{...r,...o},signal:n}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,n){return a(o=>t.request({document:ga,variables:e,requestHeaders:{...r,...o},signal:n}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,n){return a(o=>t.request({document:ma,variables:e,requestHeaders:{...r,...o},signal:n}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,n){return a(o=>t.request({document:Ra,variables:e,requestHeaders:{...r,...o},signal:n}),"createPullRequest","mutation",e)},initPullRequest(e,r,n){return a(o=>t.request({document:Aa,variables:e,requestHeaders:{...r,...o},signal:n}),"initPullRequest","mutation",e)},searchRepositories(e,r,n){return a(o=>t.request({document:Pa,variables:e,requestHeaders:{...r,...o},signal:n}),"searchRepositories","query",e)},myLatestRepositories(e,r,n){return a(o=>t.request({document:Ea,variables:e,requestHeaders:{...r,...o},signal:n}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,n){return a(o=>t.request({document:Ca,variables:e,requestHeaders:{...r,...o},signal:n}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,n){return a(o=>t.request({document:fa,variables:e,requestHeaders:{...r,...o},signal:n}),"commentsForPullRequest","query",e)},dataForRepository(e,r,n){return a(o=>t.request({document:Da,variables:e,requestHeaders:{...r,...o},signal:n}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,n){return a(o=>t.request({document:xa,variables:e,requestHeaders:{...r,...o},signal:n}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,n){return a(o=>t.request({document:Ua,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryIssues","query",e)},repositoryReleases(e,r,n){return a(o=>t.request({document:va,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryReleases","query",e)},addStar(e,r,n){return a(o=>t.request({document:_a,variables:e,requestHeaders:{...r,...o},signal:n}),"addStar","mutation",e)},removeStar(e,r,n){return a(o=>t.request({document:ha,variables:e,requestHeaders:{...r,...o},signal:n}),"removeStar","mutation",e)},myStarredRepositories(e,r,n){return a(o=>t.request({document:Ta,variables:e,requestHeaders:{...r,...o},signal:n}),"myStarredRepositories","query",e)},getViewer(e,r,n){return a(o=>t.request({document:wa,variables:e,requestHeaders:{...r,...o},signal:n}),"getViewer","query",e)},getViewerStats(e,r,n){return a(o=>t.request({document:Ba,variables:e,requestHeaders:{...r,...o},signal:n}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,n){return a(o=>t.request({document:Oa,variables:e,requestHeaders:{...r,...o},signal:n}),"getViewerStatsDetails","query",e)}}}var ye=null,ce=null,Ne=null,Va=(0,Le.getPreferenceValues)();function qa({token:t,type:a}){let e=a==="personal"?`token ${t}`:`bearer ${t}`;Ne=t,ye=Be(new qe.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),ce=new Oe.Octokit({auth:t})}var Fe=Ve.OAuthService.github({personalAccessToken:Va.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:qa});function je(){if(!ye||!ce)throw new Error("GitHub clients not initialized");return{github:ye,octokit:ce,token:Ne}}var K=T(require("fs")),Ae=require("fs/promises"),pt=T(require("os")),v=T(require("path")),lt=require("stream/promises"),yt=T(ut());function Ya(t){let e=new URL(t).pathname.split("/").filter(Boolean),r=e[0],n=e[1],o="root",i,s;if(e.length>2){let l=e[2];l==="tree"?(o="tree",i=e[3],e.length>4&&(s=e.slice(4).join("/"))):l==="blob"&&(o="blob",i=e[3],e.length>4&&(s=e.slice(4).join("/")))}return{owner:r,repo:n,type:o,ref:i,path:s}}async function st(t,a,e){await new Promise((r,n)=>{let o=K.default.createWriteStream(a);o.on("finish",r),o.on("error",n);let i=t.getReader();(async()=>{try{let s=!1;for(;!s;){let{done:l,value:y}=await i.read();s=l,y&&(e?.(y),o.write(Buffer.from(y))||await new Promise(p=>o.once("drain",p)))}o.end()}catch(s){o.destroy(),n(s)}})()})}async function ct(t,a,e,r){let n=Ya(t),{owner:o,repo:i,type:s}=n,{ref:l}=n,{path:y}=n,p={Accept:"application/vnd.github.v3+json"};e&&(p.Authorization=`token ${e}`),r("Checking repository access...");let S=await fetch(`https://api.github.com/repos/${o}/${i}`,{headers:p});if(!S.ok)throw S.status===404?new Error("Repository not found. Ensure you have the correct permissions."):S.status===403?new Error("Access denied. Please check your GitHub token permissions."):new Error(`GitHub API Error: ${S.statusText}`);let c=await S.json();if(l||(l=c.default_branch||"main"),s==="blob"&&y){let g=v.default.basename(y),C=v.default.join(a,g);r(`Downloading file: ${g}...`);let P=`https://api.github.com/repos/${o}/${i}/contents/${y}?ref=${l}`,V={...p,Accept:"application/vnd.github.v3.raw"},f=await fetch(P,{headers:V});if(!f.ok)throw new Error(`Failed to download file: ${f.statusText}`);if(!f.body)throw new Error("Empty response body");return await st(f.body,C),C}r("Downloading archive...");let d=`https://api.github.com/repos/${o}/${i}/zipball/${l}`,M=pt.default.tmpdir(),I=i.replace(/[^a-zA-Z0-9._-]/g,"_"),R=v.default.join(M,`${I}-${Date.now()}.zip`);try{let g=await fetch(d,{headers:p});if(!g.ok)throw new Error(`Failed to download archive: ${g.statusText}`);if(!g.body)throw new Error("Empty response body");let C=g.body,P=Number(g.headers.get("content-length"))||void 0,V=P?(P/(1024*1024)).toFixed(1):void 0,f=0;await st(C,R,se=>{f+=se.length;let k=`Downloading... ${(f/(1024*1024)).toFixed(1)} MB`;if(P&&V){let E=Math.min(Math.round(f/P*100),100);k+=` / ${V} MB (${E}%)`}r(k)}),r("Extracting files...");let h=y?v.default.basename(y):i,O=v.default.join(a,h);return await(0,Ae.mkdir)(O,{recursive:!0}),await new Promise((se,L)=>{yt.default.open(R,{lazyEntries:!0},(k,E)=>{if(k)return L(k);let Ce=0,Y="";E.readEntry(),E.on("entry",G=>{Y||(Y=G.fileName.split("/")[0]+"/");let fe=y?`${Y}${y}/`:Y;if(G.fileName.endsWith("/"))E.readEntry();else if(G.fileName.startsWith(fe)){let It=G.fileName.substring(fe.length),pe=v.default.join(O,It);if(!pe.startsWith(O+v.default.sep)){E.readEntry();return}let Mt=v.default.dirname(pe);(0,Ae.mkdir)(Mt,{recursive:!0}).then(()=>{E.openReadStream(G,(De,gt)=>{if(De)return L(De);let mt=K.default.createWriteStream(pe);(0,lt.pipeline)(gt,mt).then(()=>{Ce++,E.readEntry()}).catch(L)})}).catch(L)}else E.readEntry()}),E.on("end",()=>{Ce===0?L(new Error(`No files found in '${y||"repository"}'`)):se()}),E.on("error",L)})}),O}finally{K.default.existsSync(R)&&K.default.unlinkSync(R)}}var dt=require("@raycast/utils");var St=(0,dt.withAccessToken)(Fe);var _=require("react/jsx-runtime");function Za(){let[t,a]=(0,B.useState)([]),[e,r]=(0,B.useState)(""),[n,o]=(0,B.useState)(!1),[i,s]=(0,B.useState)(),[l,y]=(0,B.useState)(!1);(0,B.useEffect)(()=>{async function d(){let M=await b.LocalStorage.getItem("lastDownloadPath");if(M&&Pe.default.existsSync(M))a([M]);else{let R=bt.default.homedir(),g=Ee.default.join(R,"Downloads");Pe.default.existsSync(g)&&a([g])}let I=await b.Clipboard.readText();I&&p(I)&&r(I),y(!0)}d()},[]);function p(d){try{return new URL(d).hostname==="github.com"}catch{return!1}}function S(d){if(!d)return"GitHub URL is required";try{let M=new URL(d);if(M.hostname!=="github.com")return"Must be a valid GitHub URL (github.com)";if(M.pathname.split("/").filter(Boolean).length<2)return"Invalid repository URL (needs owner/repo)"}catch{return"Invalid URL format"}}async function c(d){let M=S(d.url);if(M){s(M);return}if(!d.downloadPath||d.downloadPath.length===0){await(0,b.showToast)({style:b.Toast.Style.Failure,title:"Please select a download location"});return}o(!0);let I=await(0,b.showToast)({style:b.Toast.Style.Animated,title:"Starting Download..."});try{let{token:R}=je(),g=d.downloadPath[0];await b.LocalStorage.setItem("lastDownloadPath",g);let C=await ct(d.url,g,R,P=>{I.message=P});I.style=b.Toast.Style.Success,I.title="Download Complete",I.message=`Saved to ${Ee.default.basename(C)}`,I.primaryAction={title:"Open in Finder",onAction:()=>(0,b.open)(C)}}catch(R){I.style=b.Toast.Style.Failure,I.title="Download Failed",I.message=R instanceof Error?R.message:"Unknown error"}finally{o(!1)}}return l?(0,_.jsxs)(b.Form,{navigationTitle:"Download Repository as ZIP",isLoading:n,actions:(0,_.jsx)(b.ActionPanel,{children:(0,_.jsx)(b.Action.SubmitForm,{title:"Download ZIP",onSubmit:c})}),children:[(0,_.jsx)(b.Form.Description,{title:"ZIP Download",text:"Downloads GitHub content as an archive. This does not create a Git repository or use the Default Clone Path."}),(0,_.jsx)(b.Form.TextField,{id:"url",title:"GitHub URL",placeholder:"https://github.com/owner/repo/tree/main/folder",value:e,error:i,onChange:d=>{r(d),i&&s(void 0)}}),(0,_.jsx)(b.Form.FilePicker,{id:"downloadPath",title:"Download Location",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,value:t,onChange:a})]}):(0,_.jsx)(b.Form,{isLoading:!0})}var Ja=St(Za);
