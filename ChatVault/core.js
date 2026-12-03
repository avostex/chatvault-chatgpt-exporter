/* Export only user-visible conversation content. */
const imageLabels={ru:'[Изображение]',en:'[Image]',es:'[Imagen]',zh:'[图片]',hi:'[चित्र]'};
const fileLabels={ru:'[Вложение]',en:'[Attachment]',es:'[Archivo adjunto]',zh:'[附件]',hi:'[संलग्नक]'};
function extract(value,lang='en'){
 if(typeof value==='string')return value;
 if(Array.isArray(value))return value.map(v=>extract(v,lang)).filter(Boolean).join('\n');
 if(!value||typeof value!=='object')return '';
 const type=value.content_type||value.type||'';
 if(/image_asset_pointer|image_url|input_image|output_image/.test(type))return imageLabels[lang]||imageLabels.en;
 if(/file_asset_pointer|audio_asset_pointer|video_asset_pointer|file_attachment/.test(type))return fileLabels[lang]||fileLabels.en;
 if(type&&!['text','multimodal_text','output_text','input_text'].includes(type))return '';
 if(Array.isArray(value.parts))return extract(value.parts,lang);
 if(typeof value.text==='string')return value.text;
 return '';
}
function normalize(data,all,lang='en'){
 if(!data?.mapping||typeof data.mapping!=='object')throw Error('schema');
 const map=data.mapping;let nodes=[];
 if(all){nodes=Object.values(map).sort((a,b)=>(a.message?.create_time||0)-(b.message?.create_time||0))}
 else{let id=data.current_node;const seen=new Set();if(!id)throw Error('schema');while(id){if(seen.has(id)||!map[id])throw Error('chain');seen.add(id);nodes.push(map[id]);id=map[id].parent}nodes.reverse()}
 return nodes.flatMap(n=>{const m=n.message;if(!m||!['user','assistant'].includes(m.author?.role)||m.metadata?.is_visually_hidden_from_conversation||m.metadata?.is_hidden||m.metadata?.is_user_system_message)return [];
 if(m.channel&& !['final'].includes(m.channel))return [];
 if(m.recipient&&m.recipient!=='all')return [];
 const text=extract(m.content,lang).trim();return text?[{role:m.author.role,text}]:[]});
}
function serialize(title,messages,format,lang='en'){const user={ru:'Пользователь',en:'User',es:'Usuario',zh:'用户',hi:'उपयोगकर्ता'}[lang]||'User';return (format==='md'?'# ':'')+title+'\n\n'+messages.map(m=>(format==='md'?'## ':'')+(m.role==='user'?user:'ChatGPT')+'\n\n'+m.text).join('\n\n---\n\n')}
if(typeof module!=='undefined')module.exports={normalize,serialize,extract};
