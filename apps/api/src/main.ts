import 'reflect-metadata';
import {FamilyApi} from './family';
import {Module,Controller,Get,Post,Param,Body,BadRequestException,NotFoundException,Header} from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import {SwaggerModule,DocumentBuilder} from '@nestjs/swagger';
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fixture,reportSchema,intent} from '../../../packages/contracts/core';
mkdirSync('data',{recursive:true});
const db=new DatabaseSync(process.env.RAAHI_DB??'data/raahi.sqlite');
db.exec('CREATE TABLE IF NOT EXISTS reports(id TEXT PRIMARY KEY, route TEXT NOT NULL,status TEXT NOT NULL,observed_at INTEGER NOT NULL)');
const checksum=createHash('sha256').update(JSON.stringify(fixture)).digest('hex');
@Controller('api/v1')
class Api{
 @Get('health') health(){db.prepare('SELECT 1').get();return {ok:true,db:'sqlite-local-demo',fixture:'DEMO v1'};}
 @Get('packs') packs(){return [{id:'DEMO',version:'v1',source:fixture.source,license:fixture.license,checksum,size:Buffer.byteLength(JSON.stringify(fixture))}];}
 @Get('packs/:id/versions/:version') pack(@Param('id') id:string,@Param('version') version:string){if(id!=='DEMO'||version!=='v1')throw new NotFoundException();return {pack:fixture,checksum};}
 @Get('routes') routes(){return fixture.routes;}
 @Get('stops') stops(){return fixture.stops;}
 @Post('reports') report(@Body() input:unknown){const parsed=reportSchema.safeParse(input);if(!parsed.success)throw new BadRequestException('Invalid consent or report');const r=parsed.data;const age=Date.now()-r.observedAt;if(age< -60000||age>30*60*1000)throw new BadRequestException('Report expired or future dated');const result=db.prepare('INSERT OR IGNORE INTO reports VALUES (?,?,?,?)').run(r.id,r.route,r.status,r.observedAt);return {id:r.id,duplicate:result.changes===0};}
 @Post('sync') sync(@Body() input:unknown){return this.report(input);}
 @Get('routes/:id/crowding') crowd(@Param('id') id:string){if(!fixture.routes.some(r=>r.id===id))throw new NotFoundException();return {route:id,status:'Unknown',note:'Fictional demo; no independent verified passenger samples',timestamp:new Date().toISOString()};}
 @Post('assistant/intent') assist(@Body() body:unknown){if(!body||typeof body!=='object'||!('text'in body)||typeof body.text!=='string'||body.text.length>500)throw new BadRequestException('Enter a short question');return {mode:'local',...intent(fixture,body.text)};}
}
@Module({controllers:[Api,FamilyApi]}) class App{}
async function main(){const app=await NestFactory.create(App);app.use((_req: unknown,res:{setHeader:(k:string,v:string)=>void},next:()=>void)=>{res.setHeader('Cache-Control','no-store');next();});const doc=SwaggerModule.createDocument(app,new DocumentBuilder().setTitle('Raahi Offline Demo API').setVersion('0.1').build());SwaggerModule.setup('docs',app,doc);await app.listen(Number(process.env.API_PORT??4100),'127.0.0.1');}
void main();

