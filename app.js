document.addEventListener('DOMContentLoaded', () => {

    const grid = document.querySelector('.grid')
    const scoreDisplay = document.querySelector('#score')
    const levelDisplay = document.querySelector('#level')
    const enemyDisplay = document.querySelector('#enemies')

    const width = 10
    const tileSize = 48

    const maps = [
        //level 1 layout
        [
            'ycc)cc^ccw',
            'a        b',
            'a       *b',
            'a    (   b',
            '%        b',
            'a    (   b',
            'a  *     b',
            'xdd)dd)ddz'


        ],
        //level 2 layout
        [
            'ycc)cc)ccw',
            'a  (  (  b',
            'a        b',
            'a    }   b',
            '%  (  (  b',
            'a        b',
            'a  *   * b',
            'xdd)dd)ddz',

        ]
    ]

    function createBoard() {
        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < width; j++) {
                const square = document.createElement('div')
                square.setAttribute('id' , i * width + j)

                grid.appendChild(square)
            }

        }
    }
    createBoard()

})
