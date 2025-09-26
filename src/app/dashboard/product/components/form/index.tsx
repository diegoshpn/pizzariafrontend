"use client"

import { ChangeEvent, useState } from 'react'
import { LuUpload } from 'react-icons/lu'
import styles from './styles.module.scss'
import Image from 'next/image'
import { Button } from '@/app/dashboard/components/button'
import { api } from '@/services/api'
import { getCookieClient } from '@/lib/cookieClient'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface CategoryProps{
  id: string,
  name: string
}

interface FormProps{
  categories: CategoryProps[]
}

export function Form({ categories }: FormProps){
  const router = useRouter()
  const [image, setImage] = useState<File>()
  const [previewImage, setPreviewImage] = useState<string>("")

  // Função para cadastrar produto
  async function handleRegisterProduct(formData: FormData){
    const categoryIndex = formData.get('category')
    const name = formData.get('name')
    const price = formData.get('price')
    const description = formData.get('description')

    if(!name || !price || !description || !categoryIndex || !image){
      toast.warning("Preencha todos os campos.")
      return;
    }

    const data = new FormData()

    data.append("name", name)
    data.append("price", price)
    data.append("description", description)
    data.append("categoryId", categories[Number(categoryIndex)].id)
    data.append("file", image)

    const token = getCookieClient()

    await api.post("/product", data, {
      headers:{
        Authorization: `Bearer ${token}`,
      }
    })
    .catch((err) => {
      console.log(err)
      toast.error("Ops! Algo deu errado. Tente novamente.")
      return
    })

    toast.success("Produto cadastrado com sucesso!")
    router.push('/dashboard')

  }

  // Função para manipular o input de arquivo
  function handleFile(e: ChangeEvent<HTMLInputElement>){

    if(e.target.files && e.target.files[0]){
      const image = e.target.files[0]

      //validar tipo de imagem
      if(image.type !== "image/jpeg" && image.type !== "image/png"){
        toast.warning("Envie uma imagem do tipo PNG ou JPEG.")
        return
      }

      setImage(image)
      setPreviewImage(URL.createObjectURL(image))
    }
  }

  return (
    <main className={styles.container}>
      <h1>Novo Produto</h1>
      <form className={styles.form} action={handleRegisterProduct}> 

        <label className={styles.labelImage}>
          <span>
            <LuUpload size={30} color="#FFFFFF"/>
          </span>
          
          <input 
            type="file" 
            accept="image/png, image/jpeg"
            required
            onChange={handleFile}
          />

          {previewImage && (
            <Image
              alt="Preview da imagem do produto"
              src={previewImage}
              className={styles.preview}
              fill={true}
              quality={100}
              priority={true}
            />
          )}
        </label>

        <select name="category">
          {categories.map((category, index) => (
            <option key={category.id} value={index}>
                {category.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="name"
          placeholder="Nome do produto"
          required
          className={styles.input}
        />
        <input
          type="text"
          name="price"
          placeholder="Preço do produto"
          required
          className={styles.input}
        />
        <textarea
          name="description"
          placeholder="Descrição do produto"
          required
          className={styles.input}
        />

        <Button name="Cadastrar produto" />

      </form>
    </main>
  )
}