// Generate independent JPEG thumbnails for every video under ./videos.
// Run once after copying an existing library: node generate-thumbnails.js
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const ROOT=__dirname,VIDEOS=path.join(ROOT,'videos'),THUMBS=path.join(ROOT,'storage/thumbnails');
const exts=/\.(mp4|webm|mov|m4v|mkv|ogv)$/i;
function walk(dir,rel=''){let out=[];for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name),r=path.join(rel,e.name);if(e.isDirectory())out.push(...walk(p,r));else if(exts.test(e.name))out.push(r)}return out}
function run(input,output,seek){return new Promise(resolve=>{fs.mkdirSync(path.dirname(output),{recursive:true});const p=spawn('ffmpeg',['-y','-ss',String(seek),'-i',input,'-frames:v','1','-vf','scale=640:-2','-q:v','4',output],{stdio:'ignore'});p.on('close',code=>resolve(code===0&&fs.existsSync(output)&&fs.statSync(output).size>0));p.on('error',()=>resolve(false))})}
(async()=>{if(!fs.existsSync(VIDEOS)){console.log('No videos directory.');return}let files=walk(VIDEOS),ok=0,failed=0;for(const rel of files){const ext=path.extname(rel),out=path.join(THUMBS,rel.slice(0,-ext.length)+'.jpg');if(fs.existsSync(out)){ok++;continue}let made=await run(path.join(VIDEOS,rel),out,3);if(!made)made=await run(path.join(VIDEOS,rel),out,.5);if(made)ok++;else{failed++;console.log('Could not decode:',rel)}}console.log(`Thumbnails ready: ${ok}; failed: ${failed}`)})().catch(e=>{console.error(e);process.exit(1)})
