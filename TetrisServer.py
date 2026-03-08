from flask import Flask
from flask import render_template

app = Flask(__name__)

blankSquareUrl = {
    'deafult':'static/skin1/blankSquare.png',
    'ogtetris':'static/tetris.com/blankSquare.png',
    'borderless':'static/neonSkins/blankSquare.png'
}


@app.route("/")
def main():
    return render_template('tutorial.html')

@app.route("/<skin>")
def game(skin):
    return render_template('index.html', clearSquareUrl='static/clearSquare.png', blankSquareUrl=blankSquareUrl[skin], skinType=skin)


app.run(debug=True)