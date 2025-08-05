import google.generativeai as genai

genai.configure(api_key="AIzaSyDbRJOEkjN1RF3-QEN98IkE52sIQsSy9pA")

model = genai.GenerativeModel('gemini-2.5-pro')
response = model.generate_content("Tell me a joke about astronauts.")
print(response.text)
