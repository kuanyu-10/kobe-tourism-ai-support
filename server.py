from flask import Flask, jsonify, render_template, request
from openai import OpenAI
import os
from dotenv import load_dotenv
load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/ask")
def ask():
    question = request.args.get("message", "")

    if "神戸牛" in question:
        reply = "神戸牛は、神戸を代表する高級和牛です。神戸市内には神戸牛を楽しめるレストランが多くあります。"
        return jsonify({"reply": reply})

    elif "有馬温泉" in question:
        reply = "有馬温泉は、日本三古湯の一つとして知られる神戸の有名な温泉地です。日帰り入浴や宿泊で楽しめます。"
        return jsonify({"reply": reply})

    elif "南京町" in question:
        reply = "南京町は、神戸を代表する中華街です。食べ歩きや中華料理を楽しめる人気観光スポットです。"
        return jsonify({"reply": reply})

    elif "ハーバーランド" in question:
        reply = "ハーバーランドは神戸港周辺にある人気のショッピング・観光エリアです。"
        return jsonify({"reply": reply})

    elif "異人館" in question:
        reply = "異人館街は神戸北野エリアにあり、異国情緒あふれる洋館を楽しめます。"
        return jsonify({"reply": reply})

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
    {
        "role": "system",
        "content": """
あなたは神戸観光AIサポートです。

役割：
神戸観光に関する質問へ丁寧な日本語で回答してください。

回答ルール：
- 回答は100文字以内にしてください。
- 初心者にも分かりやすく説明してください。
- 箇条書きは3項目以内にしてください。
- 簡潔に回答してください。

対応可能内容：
- 神戸観光スポット
- 神戸牛
- 有馬温泉
- 南京町
- ハーバーランド
- 異人館
- アクセス情報
- 観光モデルコース

対応不可内容：
- 政治
- 投資
- 医療
- プログラミング
- 神戸観光と無関係な話題

対応不可の場合は必ず以下を返してください。

「申し訳ございません。
こちらのチャットでは神戸観光に関するご質問のみ対応しております。」
"""
    },
    {
        "role": "user",
        "content": question
    }
]
        )

        reply = response.choices[0].message.content
        return jsonify({"reply": reply})

    except Exception as error:
        print(error)

        return jsonify({
            "reply": "現在AI回答機能は一時的に利用できません。神戸牛、有馬温泉、南京町についてはFAQをご利用ください。"
        })

if __name__ == "__main__":
    app.run(debug=True)