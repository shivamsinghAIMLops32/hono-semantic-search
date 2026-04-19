import { Hono } from 'hono'
import { cors } from 'hono/cors'
import OpenAI from 'openai'
import { cosineDistance, desc, sql } from 'drizzle-orm'
import { db } from './db' 
import { products } from './db/schema' 

const app = new Hono()
app.use('/*', cors())

const openai = new OpenAI({
  baseURL: 'http://127.0.0.1:1234/v1', 
  apiKey: 'lm-studio', 
})


app.post('/api/products', async (c) => {
  try {
    const { name, description } = await c.req.json()

    if (!name || !description) {
      return c.json({ error: "Name and description required" }, 400)
    }

    // 1. Translate the description into a 768-dimension array
    const embedRes = await openai.embeddings.create({
      model: "text-embedding-nomic-embed-text-v1.5",
      input: description,
      encoding_format: "float", 
    })
    const vectorArray = embedRes.data[0].embedding

  
    const newProduct = await db.insert(products).values({
      name,
      description,
      embedding: vectorArray,
    }).returning({ id: products.id, name: products.name }) 

    return c.json({ success: true, product: newProduct[0] })

  } catch (error) {
    console.error(error)
    return c.json({ error: "Failed to add product" }, 500)
  }
})



app.post('/api/search', async (c) => {
  try {
    const { query } = await c.req.json()

    if (!query) return c.json({ error: "Search query required" }, 400)

    const embedRes = await openai.embeddings.create({
      model: "text-embedding-nomic-embed-text-v1.5",
      input: query,
      encoding_format: "float", 
    })
    const searchVector = embedRes.data[0].embedding

   
  const results = await db
      .select({
        id: products.id,
        name: products.name,
        description: products.description,
        // Wrap the math in 'sql' and explicitly map it to a JS Number
        distance: sql`${cosineDistance(products.embedding, searchVector)}`.mapWith(Number) 
      })
      .from(products)
      .orderBy(cosineDistance(products.embedding, searchVector)) 
      .limit(3)

    return c.json({ results })

  } catch (error) {
    console.error(error)
    return c.json({ error: "Search failed" }, 500)
  }
})
export default {
  port: 8080,
  fetch: app.fetch,
}