const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
let nanoid; (async()=>{nanoid=(await import("nanoid")).nanoid;})();

mongoose.connect(process.env.MONGODB_URI)
  .then(()=>console.log("✅ MongoDB connected"))
  .catch(err=>console.error(err));

const Url = mongoose.model("Url", new mongoose.Schema({
  longUrl:String, shortId:{type:String,unique:true}, clicks:{type:Number,default:0}
},{timestamps:true}));

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get("/", async (req,res)=>{
  const urls=await Url.find().sort({createdAt:-1});
  res.send(`<!DOCTYPE html><html><head><meta charset="UTF-8">
  <title>URL Shortener</title>
  <style>
  body{font-family:Arial;background:#f4f6fb;margin:40px;text-align:center;}
  h2{color:#333;}form{margin-bottom:20px;}
  input,button{padding:8px;margin:3px;border-radius:5px;border:1px solid #ccc;}
  button{background:#4c51bf;color:#fff;cursor:pointer;}
  table{margin:auto;border-collapse:collapse;width:90%;max-width:900px;background:#fff;box-shadow:0 1px 5px #ccc;}
  th,td{padding:10px;border:1px solid #eee;text-align:left;}
  td{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px;}
  th{background:#4c51bf;color:#fff;}
  .copy{background:#10b981;color:#fff;border:none;padding:5px 10px;border-radius:4px;}
  .delete{background:#ef4444;color:#fff;border:none;padding:5px 10px;border-radius:4px;}
  </style></head><body>
  <h2>URL Shortener</h2>
  <form method="POST" action="/shorten">
    <input type="url" name="longUrl" placeholder="Enter long URL" required>
    <input type="text" name="custom" placeholder="Custom alias (optional)">
    <button type="submit">Shorten</button>
  </form>
  <table><tr><th>Original</th><th>Short</th><th>Hits</th><th>Action</th></tr>
  ${urls.map(u=>`
    <tr>
      <td>${u.longUrl}</td>
      <td><a href="${process.env.BASE_URL}/${u.shortId}" target="_blank">${process.env.BASE_URL}/${u.shortId}</a></td>
      <td>${u.clicks}</td>
      <td>
        <button class="copy" onclick="copyLink('${process.env.BASE_URL}/${u.shortId}')">Copy</button>
        <form action="/delete/${u._id}" method="POST" style="display:inline;">
          <button class="delete">Delete</button>
        </form>
      </td>
    </tr>`).join("")}
  </table>
  <script>
    function copyLink(text){
      if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>alert('Copied: '+text))
      .catch(()=>fallback(text));else fallback(text);
    }
    function fallback(text){
      const t=document.createElement("textarea");t.value=text;document.body.appendChild(t);
      t.select();document.execCommand("copy");document.body.removeChild(t);alert('Copied: '+text);
    }
  </script>
    <footer
        style="position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); padding: 8px 16px; font-family: Arial, sans-serif; font-size: 11px; z-index: 1000;">
        Created by <a href="http://www.shivam-singh.com/" " target="_blank" style="text-decoration: none; color: #0366d6;"> Shivam Singh </a> | Source available on
        <a href="https://github.com/sinzn/shorter "target="_blank" style="text-decoration: none; color: #0366d6;">GitHub</a>.
    </footer>
  </body></html>`);
});

app.post("/shorten", async (req,res)=>{
  const {longUrl,custom}=req.body;
  const shortId=custom?.trim()?custom.trim():nanoid(6);
  if(await Url.findOne({shortId})) return res.send("<h3>❌ Custom alias already exists.</h3><a href='/'>Back</a>");
  await new Url({longUrl,shortId}).save(); res.redirect("/");
});

app.get("/:shortId",async(req,res)=>{
  const url=await Url.findOne({shortId:req.params.shortId});
  if(!url) return res.status(404).send("<h2>Not found</h2>");
  url.clicks++; await url.save(); res.redirect(url.longUrl);
});

app.post("/delete/:id",async(req,res)=>{await Url.findByIdAndDelete(req.params.id);res.redirect("/");});

app.listen(process.env.PORT||3000,()=>console.log(`🚀 Running at ${process.env.BASE_URL||"http://localhost:3000"}`));

