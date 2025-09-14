import tkinter as tk
from tkinter import messagebox
import psycopg2

def conectar_bd():
    return psycopg2.connect(
        dbname="IMC",
        user="postgres",
        password="3008",
        host="localhost",
        port="5432"
    )

# Guardar datos

def guardar_datos():
    cc = entry_cc.get()
    nombre = entry_nombre.get()
    apellido = entry_apellido.get()
    edad = entry_edad.get()
    peso = entry_peso.get()
    altura = entry_altura.get()
    genero = var_genero.get()

    if not cc or not nombre or not apellido or not edad or not peso or not altura:
        messagebox.showerror("Error", "Todos los campos son obligatorios.")
        return

    try:
        conn = conectar_bd()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO pacientes (cc, nombre, apellido, edad, peso, altura, genero)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (cc, nombre, apellido, edad, peso, altura, genero))
        conn.commit()

        # Consultar el IMC
        cursor.execute("SELECT imc, clasificacion_imc FROM pacientes WHERE cc = %s", (cc,))
        resultado = cursor.fetchone()
        imc, clasificacion = resultado

        messagebox.showinfo("Registro guardado", f"IMC: {imc:.2f}\nClasificación: {clasificacion}")
        conn.close()

        # Limpiar campos
        entry_cc.delete(0, tk.END)
        entry_nombre.delete(0, tk.END)
        entry_apellido.delete(0, tk.END)
        entry_edad.delete(0, tk.END)
        entry_peso.delete(0, tk.END)
        entry_altura.delete(0, tk.END)

    except Exception as e:
        messagebox.showerror("Error", str(e))

# Interfaz
root = tk.Tk()
root.title("Registro IMC")
root.geometry("400x350")

tk.Label(root, text="Cédula:").grid(row=0, column=0, pady=5, sticky="e")
entry_cc = tk.Entry(root); entry_cc.grid(row=0, column=1)

tk.Label(root, text="Nombre:").grid(row=1, column=0, pady=5, sticky="e")
entry_nombre = tk.Entry(root); entry_nombre.grid(row=1, column=1)

tk.Label(root, text="Apellido:").grid(row=2, column=0, pady=5, sticky="e")
entry_apellido = tk.Entry(root); entry_apellido.grid(row=2, column=1)

tk.Label(root, text="Edad:").grid(row=3, column=0, pady=5, sticky="e")
entry_edad = tk.Entry(root); entry_edad.grid(row=3, column=1)

tk.Label(root, text="Peso (kg):").grid(row=4, column=0, pady=5, sticky="e")
entry_peso = tk.Entry(root); entry_peso.grid(row=4, column=1)

tk.Label(root, text="Altura (m):").grid(row=5, column=0, pady=5, sticky="e")
entry_altura = tk.Entry(root); entry_altura.grid(row=5, column=1)

tk.Label(root, text="Género:").grid(row=6, column=0, pady=5, sticky="e")
var_genero = tk.StringVar(value="Masculino")
tk.Radiobutton(root, text="Masculino", variable=var_genero, value="Masculino").grid(row=6, column=1, sticky="w")
tk.Radiobutton(root, text="Femenino", variable=var_genero, value="Femenino").grid(row=6, column=1, sticky="e")

tk.Button(root, text="Guardar", command=guardar_datos, bg="lightblue").grid(row=7, column=0, columnspan=2, pady=15)

root.mainloop()
