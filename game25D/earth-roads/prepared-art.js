import {PREPARED_ART} from './prepared/manifest.js?v=single-painted-world-1';

export const PREPARED_ART_VERSION='world-earth-roads-1';
export const PREPARED_ART_DESCRIPTOR_POLICY='strict-structure-with-finite-number-absolute-tolerance';
export const PREPARED_ART_DESCRIPTOR_TOLERANCE=1e-9;
const sections=new Set(['regions','scenery','northern','materials']);

/** Keep source ownership independent of the local server's origin. */
export function preparedArtDescriptor(value){
 // Match the previous JSON descriptor's omission rules without converting
 // non-finite coordinates to null. No actual painting or geometry is rounded.
 if(Array.isArray(value))return Array.from(value,item=>item===undefined?null:preparedArtDescriptor(item));
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).filter(key=>value[key]!==undefined).sort().map(key=>[key,preparedArtDescriptor(value[key])]));
 if(typeof value==='number'&&!Number.isFinite(value))throw TypeError('Prepared artwork descriptors require finite numbers.');
 if(['function','symbol','bigint'].includes(typeof value))throw TypeError('Prepared artwork descriptors require plain JSON values.');
 if(typeof value==='string'&&/^https?:\/\//.test(value)){const url=new URL(value);return url.pathname+url.search;}
 return value;
}

/** Trigonometric source contours can differ by an ULP between JS engines.
 * Apply the same URL/key canonical form to both sides, then compare numeric
 * metadata within 1e-9. IDs, keys, array order/length, types and text are exact. */
export function preparedArtDescriptorsEqual(left,right){
 const equal=(a,b)=>{
  if(typeof a==='number'||typeof b==='number')return typeof a==='number'&&typeof b==='number'&&Math.abs(a-b)<=PREPARED_ART_DESCRIPTOR_TOLERANCE;
  if(a===b)return true;
  if(Array.isArray(a)||Array.isArray(b))return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((item,index)=>equal(item,b[index]));
  if(!a||!b||typeof a!=='object'||typeof b!=='object')return false;
  const ak=Object.keys(a),bk=Object.keys(b);return ak.length===bk.length&&ak.every((key,index)=>key===bk[index]&&equal(a[key],b[key]));
 };
 return equal(preparedArtDescriptor(left),preparedArtDescriptor(right));
}

/** Native PNGs baked from the exact same source preparation below.
 * The private build flag is set only by the offline tool. No request, canvas,
 * decoder or per-frame work is added when the generated manifest is ready. */
export function preparedArtRecord(doc,section,id,descriptor){
 if(doc?.defaultView?.__SUTRAZEN_BUILD_NATIVE_ART__===true||PREPARED_ART===null)return null;
 if(PREPARED_ART.schema!==1||PREPARED_ART.version!==PREPARED_ART_VERSION||!sections.has(section))throw Error('地景檔案尚未準備完成，請重新載入。');
 if(PREPARED_ART.descriptorPolicy!==undefined&&(PREPARED_ART.descriptorPolicy!==PREPARED_ART_DESCRIPTOR_POLICY||PREPARED_ART.descriptorNumericTolerance!==PREPARED_ART_DESCRIPTOR_TOLERANCE))throw Error('地景檔案比較設定不符，請重新載入。');
 const record=PREPARED_ART.assets?.[section]?.[id];
 if(!record||!/^[-a-z0-9]+\.[a-f0-9]{16}\.png$/.test(record.file))throw Error('地景檔案尚未更新，請重新載入。');
 if(descriptor!==undefined&&!preparedArtDescriptorsEqual(descriptor,record.descriptor))throw Error('地景檔案與目前地圖不符，請重新載入。');
 return{...record.metadata,url:new URL('./prepared/'+record.file,import.meta.url).href,precompiled:true};
}

/** A published file has normal browser cache ownership, rather than a blob. */
export function releasePreparedArtURL(doc,url){if(typeof url==='string'&&url.startsWith('blob:'))doc.defaultView.URL.revokeObjectURL(url);}
