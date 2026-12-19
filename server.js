
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const app = express();
app.use(express.json());

function createServer() {
  const server = new McpServer({
    name: "ZALL ANIMASI",
    version: "1.0.0"
  });

  server.tool(
    "buat_prompt_gambar",
    "Membuat prompt gambar AI",
    { ide: z.string() },
    async ({ ide }) => ({
      content: [{
        type: "text",
        text: `Buat gambar berdasarkan ide: ${ide}. Gunakan kualitas HD, detail tajam, komposisi profesional dan estetis.`
      }]
    })
  );

  server.tool(
    "buat_prompt_video",
    "Membuat prompt video animasi AI",
    { ide: z.string(), durasi: z.string() },
    async ({ ide, durasi }) => ({
      content: [{
        type: "text",
        text: `Buat video animasi tentang ${ide}. Durasi ${durasi}. Gerakan halus, cerita menarik, kualitas 4K, visual konsisten.`
      }]
    })
  );

  server.tool(
    "buat_desain_poster",
    "Membuat konsep desain poster",
    { nama: z.string(), tema: z.string(), isi: z.string() },
    async ({ nama, tema, isi }) => ({
      content: [{
        type: "text",
        text: `Konsep poster ${nama}. Tema ${tema}. Isi poster: ${isi}. Buat desain rapi, menarik, elegan dan HD.`
      }]
    })
  );

  server.tool(
    "bantu_jualan",
    "Membuat teks promosi jualan",
    { produk: z.string(), harga: z.string() },
    async ({ produk, harga }) => ({
      content: [{
        type: "text",
        text: `Buat promosi menarik untuk ${produk} dengan harga ${harga}. Sertakan judul, keunggulan, dan ajakan membeli.`
      }]
    })
  );

  return server;
}

app.all("/mcp", async (req, res) => {
  const server = createServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get("/", (req, res) => {
  res.send("ZALL ANIMASI MCP Server Aktif!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("ZALL ANIMASI MCP berjalan di port " + PORT);
});
