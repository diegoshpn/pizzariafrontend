import Image from "next/image";
import Link from "next/link";
import styles from '../page.module.scss'
import logoImg from '../../../public/logo.svg'
import { api } from "@/services/api"
import { redirect } from "next/navigation";

export default function SignUp(){

    async function handleRegister(formData: FormData){
        "use server"

        const name = formData.get('name')?.valueOf()
        const email = formData.get('email')?.valueOf()
        const password = formData.get('password')?.valueOf()

        if(name === "" || email === "" || password === ""){
            return
        }

        try{
            await api.post('/users',{
                name,
                email,
                password
            })
        }catch(err){
            console.log(err)
        }

        redirect("/")
    }

    return(
        <div className={styles.containerCenter}>
            <Image
                src={logoImg} 
                alt="Logo da Pizzaria" 
            />

            <section className={styles.login}>
                <h1>Criando sua conta</h1>
                <form action={handleRegister}>
                    <input 
                        type="text"
                        name="name" 
                        placeholder="Nome completo..."
                        className={styles.input}
                        required
                    />
                    <input 
                        type="email"
                        name="email" 
                        placeholder="Digite seu e-mail..."
                        className={styles.input}
                        required
                    />
                    <input 
                        type="password"
                        name="password" 
                        placeholder="Senha..."
                        className={styles.input}
                        required
                    />
                    <button type="submit" className={styles.button}>
                        Cadastrar
                    </button>
                </form>
                <Link href="/" className={styles.text}>
                    Já possui uma conta? Faça seu login
                </Link>
            </section>
        </div>
    )
}