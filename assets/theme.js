/* Cobalt theme engine — accent, background and logo colour, saved per browser. */
(function () {
  'use strict';

  var STORE_KEY = 'cobalt.theme.v1';
  var DEFAULTS = { accent: '#2f6df0', bg: '#060b16', logo: 'accent' };

  var ACCENTS = [
    ['Cobalt', '#2f6df0'], ['Royal', '#3b4fe0'], ['Azure', '#1e90ff'], ['Sky', '#38b6ff'],
    ['Steel', '#5b7fa8'], ['Teal', '#14b8c4'], ['Violet', '#7c5cff'], ['Crimson', '#e5303c'],
    ['Emerald', '#16a870'], ['Amber', '#f59e0b']
  ];
  var BACKGROUNDS = [
    ['Midnight', '#060b16'], ['Navy', '#081a38'], ['Deep ocean', '#04141f'],
    ['Slate', '#0d121c'], ['Indigo', '#0b0a24'], ['Ink', '#050505']
  ];
  var LOGOS = [
    ['Match accent', 'accent'], ['White', '#ffffff'], ['Ice', '#cfe3ff'],
    ['Silver', '#b9c3d3'], ['Gold', '#ffc107']
  ];

  var MARK_DATA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAB/CAYAAABop8nXAAAnV0lEQVR42u19eZRkZ3Xf79bSS/U6S8++L5oZjUZbJIRAxnIIYLyAj8GQ2JzYDgk2Po5NTkJk4zg5IoDJAhgwOMchseFItliMjwM2uzGgBYGWkUbSSJrRaPZ9unum96Xq5o/vd/XuPFV1V7163V09Ne+cd7q7qvrVe9/3+353/e4VXD1qPlRVKr0nInp1hKo/5OoQzAlAswCyHN+M+x38237aKe59/zNT5jU7FUCRZ8l9fYnnNN9T/5qIlK4CsEHZq8JkYwaAlDuyAFoBtPD3PICcA5r9zLrPtvHz4t5rBdDl3mvh38sAtBNQ4wBG+LNEsE0DGAbQD2AUwBjPfgCnAQw5wHq2Vv9TRHQ+mP4qA0bAbAWwHEA3J72TE57jaSBoJaiyjonETZ4BqBKLFQFMEDTTfL+F700QLFO8Rhs/P8X3ewGs4j3m3HdmHdjzfH3KLQgBcBHAWQCXAEzyu8f5nVP8OUpAG2hH+PnpuVItpAnYLkPQGNMYo+Rj7LQUwFYAqznBSwEscZ9tc9fJx8Rq1bfEiZ/g5E7EmOsSgAucfAPjOQCnyFzKe9UY2O3MkR27AHQA6AGwhmcX79svlil+7yTPYX7/AIDzAI4DOMr7soVh4t1EvP1eiqkCVbGkLHJwlTsyMVHYBWAtgA0ANvH3JXzdRFyOP7vd3wY8r6vBTXrSsdOYbgYHqCkCoejOcQfWKf49VoalLrpzgGfRsXmHO43dezkWK7jwevjcU7z2EIBBAnOEP4f4Hf38juM8zwMYrpUp5QphuizBsxzASgB9HNwe6kyrCbxV/LvAiTEm8+DSeRg7rXAtjd1D/DtKDphTDpAjDoiDZM2zBIrpiHYayKd4nRay/QYy5QoH1ALB2kNmFf7fkAP6CbLkSbLnMME7yvvp5+cnyoFTFiHYMgROC0FU4CreBGAngF0AthGMnRw4E7VZZwSgjA7XaGOiVbyusdODdNoxpmeu0wTOC2SvYf5fzum5nVzUazmm2wGsJ1jbHJObCDfQDfE7zgE4AmA/gOcBHOP3j3kgSoODTWLWpVmC6wmya7hyV5D5jPW6nFWZaUJjyy+qkgOlgWXcMeaAA+cgRelpAuY0Gc+AuBPATwB4JV+TmPWsMUBeIhMbEB8A8EMRGbUbzS0CP2UHGW4NgbeB4NsCYCOZruAU7GrdJVe6f1djOqtJjkIMMCVnmY8QiMZeB3g+DeAHZLI2ANdykUtMiogz7gpky/UAdpBBJwA8AWBUVUVENNeArJdzD7CMonUrH/paAOv4YIUK1uhV11L5cZAKn8mQiPJc7H0c8+spSp8DcB+Ar5HNzjkXT7lrS4yJMwTrKkqqvP/HXIOAzq+e5Vw126l77CL9ryATtjnQyVXApQbQrGPFrNOxlYs+79wtSb6j7HzlGgB8GRoKyylSd5HpdnAlrnCGRGaBmE6bxI8qMYs85/yfOb7XGpuHasZOqRdOxAGcWyDQmV7STsNhPYAbANziGK/HuUrmUp8rzQK0uIPVRzcyVbptMmVcPFLGYGi0o+TcNuq8D5kEC9hcPwsHQGfVCoF3DYCbANxM4G10ztBsggedbTA1ZhXOpBv50NlUTPxImWtpGRDHdaysA6Q9XzxG3EhqRRw4OdTngH+Z+M7NM/jy9C+tAbAbwG0E33YC0tN7vY7eEl6eGTIdc0lYHLYlxrQl50oYojthiOeEmxSL6U7EQOiZL4cohGcLq40Kf7s7W2OfyzugxnXe+TS6zKfow35JFn9xwQDISEUb9bmdAF7BcwdfK6QAPHVgm8Tl3n4bvLwbxBYHEBOlBrh+AGfoijiI4LQ9hygk5mOg07Mo5z6UZ99rrqWemO+yi793c6Gao72dvxtQ87HnwRwwZ9y/5xdrJgGIbeHOnwh2ul4XDYrbeN5Af16XA0DSASo5Npooo2vkOIkFTl7W/a8NzABdDAcQogMnEBIATiCEmAYAjKSRS8cxMQuzLQasVv5ecMq/gbAXUZjRgNvNMSw4QyEXY8x6FnURUeZMBpenjZVqAP40QpRkdN4AyIEu0LrdjuA9/wmyXp8Tt1IHpZtHf4jsZY7rzhhTZGOGgIWo+hHimIfo79pLxhvg9XyWh1aRS1jtYYtkuIwojadwGUt3cdxWkj2XEoRL3e/2dw/HodUtOkkgPqc5DuOO6S9yYWZijJypAHh115mIqym5OQKerZatNDJuo8jd7FgvSSqTutVkgfcJrkoLnJtulSszEEUOxAUAhwE8CeCHAF6kyO0n000voGun0riO8L4PIYo25J1I76Y6s5FehdVc/Mv43hrOyTii/MPMDA7kklskBsJTAO7nHOzgYlhF0HehfIJH0Ukos6ZfStXKzRH4eihifwrAndT71hAYmYTgs8EYIFDGCLoeDkBnBf1EnSjpp5h9gmz3LEXuRRGZ8s/RaHs7RMSnZ1Uy8AqOBZc4XfJ2AG8leATAjXz/Il6eduYt/GJMrRnhoj1NsC8lwJfTdbaO50pE8fhpRPmFw877MCcMmOWD7QDwKgCvA7CHr+USKMo2CKNc/afJeq0cgLUc5EyFa5tRcoliYx8n4ccE3nA542GxbCyKqQRTiPIBj7oxmSYAHwbwMYQ4uumR3ydoTax3OJKwBNUhRCn/RV7/EsfPFnsrr7GZZLOdzNjF/zuNEE8+yftJF4DO2OgDcB2AO8h8u/mguQSMV3J62knSv/I71nLVtVe4tv3/BK3XpyhqH6GudxYhLaiERXzMsFBUA42rqq6jg//jCAkFxwG8hWD5JMdpF0ljM0V3O4FykiK/H0DRfZ834gBgSlUnyXL7ybre6LMcwvMEdnoAJPhypOKbAbyBBsc2x061gs821piBMEogr6co73bWWKVrjFC3e4wrfS+vN+TF7RV8mCj9WY7FdwgYW8zDAJ4hKA4CeAhRvN1YcJjs9SJenoCAmMpirq+LZVxw2VgwIB0AOuZbQvD9DICfpP5XSKDvKVnvPIH3IsFoSZGrylhclXTFgwC+R5G7l6w3WavyvxgPAqLEjVY/D+CbInKa8zXtdGKIyKSqniAz+l15OeeyGp9p0ZZjYqcelGbwkdbNgEJRuBvATwN4LZXQdiQLWI9zIJ6mE7iDOuQGKrytMwDaHvQCxcA/AvgH6ir9XKHNchj73UHd7BtljDL1vtQYiKYpUjOxz6WhHtQPQGclthAgb6CPbz1N8VrFboli9jAt1FMEtmXFdGLmjUA2qBeo530HwIPU94YXu65Xh4vn7bRaD6pqh4iMqGpZS7oCgIpzfaNJg/1Cel8J4DUAXo+QoZwEfEUqqM9RSX6R4LuZFtVs4IMz9X8M4O8AfJss2HTgU9UMjY9tAG4F8Pdwm9Hp4yw1iiqSS/KAzuy+ncy3HclihCUqyPtppR5FyMS9lWzaMcs92iodoJ73FRocpwCMNiHz+eNtHJfvE5DjzihoaZSbzCUAnyWPvooUv3sW3Wwm5htB2GfwPep8mwnATVWyaZE+qecJPAPxVDOCzxkfPTQI/0ZEzpXZ3JVkvhYWgM7bvgIhvPY6uluWJHgY89EdBvAjWqzLyHybaEHP5rQ29jxEF8IPEHZyjaN5D+96KQD4aux1D8KxmVwrDQVA527pQEgi/WdkwCUJ/XzjCJGJx+iLWo4QK95Df1+mimuYo/RBWrxPAbjUzOXRyH45AP8CYQvkAceKEtP9LTS2oEct4GkhS12HkFywAclKVEzTWn0cwKNkQtt81FvForAs3X6C7kGEmO7FZtb5VDVLkN3OsfxrjkeljO+GMEQyVTyYbURZSn3vpjrcLV5newzBa76F111V5fVKvMZBhPjmPq7mZjY4gMiX9ys06h6KuWQa8qhmwrN0hWyhy+UmhCBzzQOE4Os7hOCrO4IQ192DkELUVaXonUSIauyjj+sYdcGmPZzrZQtCBtLnRWRihqyexA7medUBXfbucgLlDlqqtZrxprOdp863n0CyFJ7Z3C3+OiME3QHqgGNMVbp6BN1vEMA3Z1GluhrlhnNVgG8ZReQtZKr2JIuUVtdxAmcIIalgK69fLfgmEYLj+xEc1/1ogthula6XXgBvBvC3InJ2BvazBNaGF8Hm89tA8O2hKE4CvikaHgcRnMS9CEmR11IMV+sOGnH647O8ZrPrfmZk/DxCltD/i73e0MdsAOwgU23nz6Qe9BGEpIC9ZLBeRAkG1URQLOLRjxCqO4rg5Z9qZrcLpZSqaguAX0Zw6O83l8yiBKCqisvxsxy8Dfw9yZ5Qy6I9QPAoQhhvGWbO6YsbMCOIyob1o0LBw2ZjP47BHVRnviAi07NsnvIVrRrWDWMVR60U2kokD7dZVvIJiuJViAodVit6zXdo7DeIecjUWAwkyJ/vQPCJPrTYHiBTYYW0U+TeQAOkF8kyZyxR4Bgt1nau1E28Zr5KUE/QgNmPqGj2dFMjL3K97EQIiX5JREYbcUNVEgCa7reTYGlPqNROkPkOIGx77KYbZyVCrLJakW6Jqi8g2s9xlQEj10s/QgpaLUetpdbmnQFt809S3Q90vRym5TpAYC914KtW/7M0fWth0NTgc8bHClq/s7leys3xqC3ihWTMTIXX2hDtLU0ScvMAPEMdsISof0W+ymua9TuMqF1AU+zrqNL4eAsNuS/V6Hp5qbRGitUeEh252KrKpMR+ti1yFFGZCyu521XDNZVi3Kq7j6DJ/X7O8dyOEPf9loi8aK/XAMCG1AEt8rGFxkKSbZUGnCmy1gD1jW4nfmtJhB2j+LXeZ1cdz+H4aXopvlgjqKxcXEMC0HbJb0YIu3UkXC2W89fPcwpRd55aSrya/mf1+SaaWf9zul8OwDsRknkfjblkqgFgrhEBaLqfdRZajuSRDwOg9aDIxHTKWsT6CBnwogGwiR3Qpvu9GiEr6d5Zsl4WnRumFVFxm46EK8U87GPOcGglqPtqdL+YH/E4LeCmFcHGfvzznQh7p7+72J+rnA7YiajSVNKqmxZ+O0kQ5hD2kvTi8np11VxnECEEN9DkFrDQ8XwzQvWJe0VkMCH7CRfzghskmTL6gVXtrKcgtQHHqouaczvJdV9qyiwizSx+7bnfxXH9Rp2GzPmGAaDbdNRGQ6G9zhuz5IEBJzaTsKkvNt7MWS8WdtsN4I0A7rNaLwkXpDSKMed765qfrq8O69cDp+ge0iyvJHtIrEZxMzuf7dl/g5Lly3Wwl/UPbojxzDj266Tla4ZCps4BsypMthG6FfVVV29KAMaSDn4BwD0icqxGx3Pc0Cw0mhFie357EXUoqocBDThTMQZMUh11qskZ0J773Qj+0PtS0N1se0NDAbAVUY+KPJI7oK0s7gR/Sh1sqs2s/zn224VQ6+XeOtnP63/DjQbAdgLQXDD1rlpvPGgdg9XM3TBt3H6bRt3nU2C/fCMbIVakOpsi69TDYr7ZcrOy3x4AvwTgcyJyqE72MyMk3zBGSIxp0mpv75mrlFCPs9ZWeTR+Z/e0weejHr+LkM52T4pz3jCSJW1m8UC2GsPmSnlZq84qDqtl53uiNcNhUY/bALwJwP9x7KcpzJFFqrDQTDgXos121FnvMrO4JhPoHQbAHJpEF7QEUdZi/HcI+2m+kOJX5CiNzl2JDOiva21HfeedpIBuJh3QdLzXItRg/IyIHE8x46WbemDxSgaggcb0DW8Na4J7zDSDCHb5fm0A7kKo/vDllL+m3UmmBT/mUrn3iu40ol67pRqMHSsN1wGghfWNS1dwQoKl278ZoRzKvxGRM7SI005DszGUNPaFJJ2T3ByCz/RAKwd7HsGT31cDowlCcoTtJcnjCg3LUedT1ne+C6HMxldiFnFac+NVolQWtAOxANA57RNSpdjsRNT2aYxK7wBCelW+Sha0Cg0rEcKEbWiQ/awJJsYDoOzvLKvxLoRqFO8VkfE5YD8jhzz/blFVdRLLmlIjpjaVcPmW2EqNbrQRGNC6pPfxp/XotY1FBTcAsw1WJ6Jk1jZEiZSNBLBMTLS9xABlmEBnuNYWWr6fB/C9OWA/UA26AOCdqvp6zoPtvZl20kYR7ZLMUfKcQ1SRIuvOnKoO8b0pAH8hIo9WYzjNpQjucsAxAFpafbGG63QSyEttMFS1YapizdRRyNVYNFdSD6Ju5t18rjb+3YVQ/H0QwKcMAL4ChGdTe357LT4efF3KAP9hAL/FcTVjxJoFjcfEsxFJq8OLLTh7phJCnPpt7rsOIWyWmnUB5WI3l9akWmm3PgLwDB/wEh+yFgDaPpUe1J8omyrz0VnchVAWdymixo1diAqu20Rn3M8RN9lD/HsMIdPlcYTyw1mEnm2eRaTGefL/l1FViMhJhIzqtNh/HULnhBUInaq+D+Br1d6nAdDCZUkjFuWs33bSeS9pfpQArLW0hu1TsZbwjeKOsdX9bgD/ja/tRwiZnUSogT1IgNk5zHEYt7GeQb8rVgKUZ7tKkiD2utLIyZixU+XzmW7qWbgToVPCddTND9FV9FEROVerZZxzD2sp9BcRSqhJnZOTJ2jMerXrjyDq1ig1XMc6ejeaP/AwF1U7gK+JyIfqsB4zVOhLabo6+L8lGhszXsdEt78H9gVcj1CodDtJ5TBCK4hnY5Y8kljBpoTaCjUWzKYAwF6K0QHqgAOOBWcLiosT58ucIZLFwpdns8n8Agf+IwDepqoPI7TImuIG8tJM4ihmPc6pdV8D8Ey/3IHQNHIZoiq3fwfgkL+WsWoSaz1HPWaawBvkOZGCeMo65uqiWDqLUK5tkA9VjT/QXAOrEOrVHAAwqKoLukPOGwEicp+qPgvgowA+DWCHqv6JiAxUMhIW0iUUA4+IiDGWqmo3Qteqm7nwXwTwLQDPVwCd1uMmMgacIjMd4XkNwkbybJ0gbKeesIIPcparaAcB1VKlP7CV4NuGEJ46jyjFa8GtYPrq9qrqmwD8ewC/A+B2Vf0vIvJjP9GzGTVzDD5x7OaBB1XdQGPqn5AgvgvgRyIyUg7Aafkmc7xgUVVHKSLPk27TGIw26g6byVznECqcHkcoftSJ6lpz5RA2TG1CKJx5mOpCQ1RJpX6VEZFhAHer6rcBfBjAl1X1EwD+r4hcqAS0eSyRJgihtxIXjiB0J30jdbsXAPy5iDxeAXSpLxA/+X4vR1pdFK0kxxYy3lmC8AyNnZU1uHW6Cb6VFOkNkU4UA6HpUQ+o6hsBvAchofSfqup/B/CPjjFLaRgXCfRWpS/1BoRcw00IbS8+KCKHyonYubyheDbMtPNJTaXAgjn6x9Y6kXsJUamNar7D9EnrU7yKPsH8QhdXLCeOPRuKyAcQmscogM+RHVca+Ob7/vm96wD8ARfGcQC/JyJ/bAmvZsmKyLwkfcQBOEkADjtw1HMT4hzStuHdWm0dQ1TvpRp9IkvgbeQgmn+x4Q5jQwLxUYT9vP8DwL8E8FlVfS1TrsS5LubruBVhk9NXROTPROSkqmacTjivcfZyAPTVSIspXD9HsKyjMQKC7xlEFe+rfegO6pO7EIozdi7ABCZhw0kR+QR1rQ0APgZg9QztVOfysCThIQIvO19sNxsArabfebpKzlIfrJcBM9TZttD6XUKQP0/DpL9KoFtc1ar3b0OyhtkLYqC45j+dCKGqE3xtThhnBvGuzgW34Huu4wC0ouIvOEszjU0wBYrOa8kAGeofhwj0MVS3dTPnxPBWivWWRtMFKwChHcAnEXrl/U8RmYz7E+t5jvj/zsBoDZVLmYndsJXVPYzQWHAQ6ewdyCM4nrdRhHaSBV+gf9B0wWrA3EZLeBuB2N2IBsnlWJASgH+LkOX8n0TknO37jQMm6XMkrBHYOAB0rpgxJ4YHUgKgb3y4hQCaIsj3kgkHq1ydWVrWOxE6OW0iCKUR2Y8i+BYAvw/gTwF8p1JCQK1saJ+rEbQWas00HAA5ANMUveazG00BhOZKWUY9cBd/H0QoNfsMXTOTVYhii7CsRWghey2Nm3yjgY8/OxBCdPsBfMT0rpmyWGplsxo/b0bf8kZkQDvGCT6rzZxGdSqLDW9F6BW8naA5ShAeQkhZKlYBZlPmNxOEm2gRZxsIfBbxeC9CaPOuWopKxtnQDJl4UmoC0TvNeV/SCKK4HABNDJ9C6Ep+BOkUB7cMmeVkwd00IobJgI9TH6wmDGjXWoUQSroRybu5z5nep6p30uf2EQA/SKjfvZSlQrBdUXukczMw4HnnKtlGxsmmAMJ2+gT30Ni5QKb9MQHVjWhT+0yJCpauv51i5SxClswkgOmFatjsdrcto+h9AMD/tthrtYzl06NUNc/i5MdsmyaSh8mKiEomNx4AOVC2R+AoWXAPdbZ6K1WZLthL3e0sgb6PYH+AICyQHVtnAWCen7uOVvVpRO3BJhYAfOLG8G6O2a/XWs3exYpVVbcB+HUAP0ff4R8yuoKEO+bGnBhuTB2QAzVJdjqAkAJ1Bulkn2ScEXEzgFfx9zEATwJ4kN93sQqxb5tjVvFar6a+1bVAERJjrLcC+FUA/1lEnoi7XGaxajO8Rk5V3wHgAySC3yJhfFFV/7WqtpiTO6EO2N3IItioeog64OOc5OVIXj01DpwCDZJR6psjZLCHcXlXzd5ZRL8BegPBbBnX06p6ab5EsQPOJoS4730A7q12a6VjSKsH/dt87g+JyJP8zC/SnfNhAK9W1btF5HCNInmcY55vdACCLHgGoR38KupblsNXLwgtuWAHmWsYwP0E/AMIDmfQ39c9i/g3QO/gopnk/T3P/aqleUj2hKrmaXD0A3g/N5rPKnodeFsA/HOERoTfBvBZ5mpahsowgD9Q1Yf4PV9S1f8oIv9Qg0ge5xgZALUhAeh0Qcte2UddawmCIziNFWRO5RvdwDyBECGxIuUZBOd1Lyp3eRR3reudaFZa1oOY2+TVDIHyuwDuAPBrrpbzrFnQBN8OhCY0AuBuEXkuDipnmHxVVfchJDV8VlU/iJD0OlkFCKc41n0NDUAHwkmu6Oeony1FaJTXk4bORKCsRUgTmiSQ9tFC/gHfn0RwXtveW6nAghkO7PWIeg3nyISDfnthyqK3qKq3I9R0+TiAb87mcokB620Inc+/CeAvHetpmcRVZQbLEVV9O4D/AOAPAexR1f9KX+NMInmCXoOOxSCCbYWMImwq+iFCGG01or6/kgIIC9ThPJj2kQkzTqTuJPBn6rjeQl31ejKo1UM+qKoX6aLRFMFXUtUlAP6YqsOnCKCy7Ocs5ZKqrgbwm1xYfyQiz1QjSg2gIjIF4I9U9Qm6fK5V1feKyCPmtC5zD2MklD4CubiQ3TZnBaATxcNkpUcR9RJehXTKe3hDwqIuGYQ48fMUG1ME1DWI2r5mKlzLHN43Iqox3UIWH1TVyXoHPMZwH+b93yUiF2cAn2e9n0MoZ3E/gA9wG2eGDudSFfPitwD8PXflfQLA36jq74vIPf47Xa2aKVU9jxBFKlDtaWgG9Ob7AELYrJcD/hqklwhgINzkfHwGwkMUHRNcCNeShVsrWMimA1qMuIWDXUCIupxT1Yk6LWRzufwqQsbzr4nIwXLsFXMq99GlshbAx2wDUBKfnhPJGabUvxXA3QA+qqpbEWLPw46pbWGc4hx2LQoAkgVLFIXHuWoLHMQd/D0NUWwdmzbh8qI+T1IF+C4NihHqoWsQtRWTCiA0cVxA1AVqH4DTqjqWBIRuQm+kn+5PAXy9XJZLzKn8aoRev08BeI+IjNazqTvGhhkRGQdwl6ruBfAhANtU9X00iPy9nUZU+BOLggFjovgYQhGaAkIPi52z6GW1WsamE7ZwoJYhtKc/SkPIfFmvQNj2aSXEMhVA3UPW7CQACwg7wU5yO2qpWgC4MrrdCAmmjwP4OMcnntdnrFcA8K/oRfiMiDyYlPWqFMl/paoHEKps3aOq7xGRx1mpYZrjKJQQB1BFFatGEMFx18xzfJhVnNhVKTGhgbCNDJdH1MH9e9RDf0gmvISwkXojma5c9ax49kyeakMvXT6HqBeOV+Gv86D6IBfGb1oFBAc+z3o3kvVOAHifiPSnwXpViORHuFH+kwDuU9XfEZFv8BkuOB1+cTBg7CGLqjqCkFD6dQLmp9wEp8GE5qJZSTBax80HaR0/jShefQvZZR0uL4fmrwWnY3Zw9W8G8BBCrt6pKpzWBr53UO97t4g87XUs95lWst4dCB0uv5Y261Uhks/wXt8P4H+xUsPnVPVF6oE75jqTvFydQj++uXpWm6qOERDDBEsXonBdWiC0XXV7eP1VCOE68xWeQLSH5VaqA8t4P1l3HYmBupuA3YCQifMILe5+VZ2KAzGm990N4E/oEBbHOsZ6u+leGadlfHyuWK8KEE4C+D1VPQTgw6raKSKfVtVvAdjCecyiTNy9nro2rg2w7xVdBDDJuj6lugBoDwlggH6o5WSWV5FdWlIGYRei0mAbEOLIP6JV+zQV6wNknJsQbWBvixkp/nptBOIGunfup9V9GmHb4qTzuZVYQPzjVAE+xYmzkrzGer9MafAVEfnifLFeFXrhn6nqETLhVi7YHUxqmHQFN8WpQRmwlAcBWlE6uP+zrbhtHP9llEoZelHOALhkXghJiWatdssdFE2voP7WjnTTfqycrCUwPEk23MsBFQLzZorkXTRSrCZ1PJ5sJdEs8+cpgvoJqhcnyO7W/f3TAG4H8BZ+P0RklGNwPUJH80my4wsNVhnLnM63AfhLzo1tEX0/VQljK3vPPAzDCNlJ4whFNeNVsoztWhAVJl2DkEe6laQxRQnzMLgRTUSm0gKg3cBKOn9fi1DveEsZBkrjsDo2lxCSF35EVeAAgZTnd99KMG6gIdPjFoUXy3DAPk1WfZTnUQLxVwC8DyFe+3UAXTQ+OhFSr16HUCn0Hif+Gqqav6rmmCDxSwjtv6xI6F46xc/TtbaG6slSjvUhgucUgIsuDcwSjDsc21nSyk666NYTA2P0PPw15+uYiIzlUqJ6RUh/Ok0gXKKB8AbeiFU2TQuEFu2wqql9fNi91OWepV54lq9tQ7QNYCOinsg5pydm+fomDuR2Gjd7OVHvAvDn9EVm+LxvpoV7HqHGyrMLKXKrOIpUG/6WUZPf4L138veH6a7a6cZpjK+DC3SEhVbNj7iWY7WDY7eWQYJlBKUlFY/z9aVeMqZaJZ8Uf4mTdo7U/SZEVQzySK9VqC9atI4PvIkDsY9uohdp4T5HsbrHWctruFq7ECUy2JgsodjYyP/pI+OOAriTTP+zvM5nELpZllwnp1IDsZ7XzTJuzu8lcJZQbbgFYZvrap62BWOMhPIcF3Ubx2wz53U3QbuVun+hzDyrMwA7HSjTb9NAEI5w8r/KCMZrqB+unyFyUS8jmvN6BSMfR6kjPk7RfBah0uf9BN/1AF7JQSxwYNud1Qa+toETMYlQUWqEK/sxhOTQRwD0qOoEP1O2ncICAE7cIs3zGTu5sKzW4nECcKNz0rc4aaX8vZX/34ooZv9Gqlpb+J7/P6ng2zUDchnvaW76hJABJlT1ICfe9Kg7Se9LERXJSe1rncO5wEHeDOA26jAHyYJP0O3yPH2AVnPQVvN6/q9Z8VYhrAVRla8zCHHptwN4PVl2Pye0H8BkORYs53NLCtAKHZh8v2YzuMx1ZUWdtiMqFNWHaBNYJRVJuOBWE0DnCNo1BFNflXNjLTe6KbpzcwZAd1gCw8OcnONcNTdRVyikrBt6RmxHVCJ4OyMmN5ERj3AgT1FnVYJuF0WJlX/rceLYXDpZDvrP0LK7QIA/QxF1nJGVS4zW9CPqj5Jag50ylqhNbh+fpZd/r+bzbCRbrSYoq0mlMwbtJmB7cHkD8bqfZU4BaKEhOh9PAvgG3SWvoEi+gQPWgrnbJmgJDgWu2lfSQDpD0DxGdjzL3x91Yqfb+Ry38f+XuhVsPde2coInqScOIypH/CzVkTMALqjqOKLUMvOvqfs7XpNRY/61nBOrORcAWMp72O0W0TI+Q7v7vCTQwyWmJyuqa7NRiaHnB4CxY1JETjAp1Bq5vEBWMiMlLed1OUZEDFgWinslWbqfFuFphGSLI2TIUwRlpzvbna/MHNoFXtf+BpnoOoJ4GFGHpEkq9+M8R5znYMyBztxNvtDnat77CgJsKaIWFj2I0qxaY1Z+Wn7YSVze6akWAObd+Mm8AtCJjFFEG9Kfot/wTkSFhjqRXihvtsFYgqhERZF63RDZ6wSi1hKX3KCP8XOj/JyxmPnEupxq4b/vpfrMbiKMyUq8vlWFaI/pZa2IwpwrCbgliPrOtTl2K9ccsd6mQxbZyDv/qznoazla3T1n55sBvYEyzr0mQwTiEVql5gpYRzZJYwvoTAMbF9UFRLWodzgGsi6QBlCroz2EqLeKTUgWs6c3mVVqzts2x9StTt/MuzPrDAvBy8OLkgLYKo1TO5nVsp0sQ71U43Wyzv+aWRAAlqHzM4h6lDxLVtxFhXkdxU5a+0+qAaS4VY8yuljR6WvTiPrrTTkmrLa2TR4vz+rOVqmrlQObzNG4GAO2xXTRWr/PehK+VOxqwQBoCZyISgOfIhCfo5jZTPFs+X59TjwjRYd2NewYX8XZOZx0XUCwzTQWxs59dFWZ8VjpGXwLMmv/YYbZefOZLiQDxrOHjUVGKJaP0YH8KHXDa+hDXE+xVYjdv8zTRMzX9ywE2MqBqEiwZDj+S2hU3YCosbU/ik5dGaZxd4b69DFKuKc5z2jIsrauC3meCqs5PnfSp7fVOVN7nJvhiipdtgCAKzkVY8KpF2atTyNKZTNrtoRow9gYQTdIaXaaBucRRE76Ab4/nlo61hyC0Pu/2qgIL6MrwvxzW8iKK537Iev8VtKoC22BGM3rY6UY8Hzf6JdCizGfpzqGs/ZupylePcAu8b0LiPomm578UqPJRTExjhHNbdHmfHmrCUDrxmTNEZfyMwVndWWaDHDA5c5tbzz5vdbqFmvRsdmoYz87zdF+kcA6zfM8Xx93hsYkz6IH3ULrFmkxozmVzfdmTtiVBORGgrOP7xWcm8W2fEqMKRcTsLQMyEplfvdnkcAYd+Aw0WoVKCyEaI0rz8f8oBPOH2o9pof4es1VJxataHKbXXwAviXmXzOHbS/ZcDmZso8MaXmBVpE1Hq7KzIMRohUs3XINrEsV3EFFBwwDVNEZEGNOpPrG5CMOXFN8rZ/sNoQoOjMZA7HGzhkLr1+RAJwBmFnnS2tx/rYWAtOyX4wZO3B5mM3CahY/9jFXv8FGahhjmUEn82Cxwzu+p93ni+40XW0aUc7eAH+O8jVzlvcj6v9n151y3zMZA7Ix5XQl0TnX/q4rUykK9fs6eLYj2u7pf7Y7y9vcPa2I0ry8xV1N9KFc1AJuwkedaDOWMdYa5PtxC9WDcNpZn0MOeN4yHRWRiUack2YDoJQRp/HXsg5wvmC6B20eL49UzMQScVGuMaCNOWXdIkSjjs0q9U7RmLgulTFAylnAZf2xVwHYWED1IbGss8Kzs4jWWlwi3v1RigGniBRLyTXqcRWADQL4ONDK7NNFIzJYvcf/B+g3PgukKfrLAAAAAElFTkSuQmCC';

  /* ---------- pure colour helpers ---------- */
  function isHex(v) { return typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v); }
  function toRgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function toHex(c) {
    return '#' + c.map(function (n) {
      var s = Math.max(0, Math.min(255, Math.round(n))).toString(16);
      return s.length < 2 ? '0' + s : s;
    }).join('');
  }
  function mix(a, b, t) {
    var x = toRgb(a), y = toRgb(b);
    return toHex([0, 1, 2].map(function (i) { return x[i] * (1 - t) + y[i] * t; }));
  }
  function buildVars(state) {
    var a = state.accent, b = state.bg, rgb = toRgb(a), brgb = toRgb(b);
    var soft = mix(a, '#ffffff', 0.45);
    return {
      '--accent': a,
      '--accent-d': mix(a, '#000000', 0.25),
      '--accent-soft': soft,
      '--accent-hover': mix(a, '#ffffff', 0.15),
      '--accent-rgb': rgb.join(','),
      '--bg': b,
      '--bg2': mix(b, '#ffffff', 0.035),
      '--bg3': mix(b, '#ffffff', 0.07),
      '--card': mix(b, '#ffffff', 0.055),
      '--surface': mix(b, '#ffffff', 0.05),
      '--surface2': mix(b, '#ffffff', 0.08),
      '--bg-rgb': brgb.join(','),
      '--logo-color': state.logo === 'accent' ? soft : state.logo
    };
  }

  /* ---------- storage ---------- */
  function load() {
    var s = { accent: DEFAULTS.accent, bg: DEFAULTS.bg, logo: DEFAULTS.logo };
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return s;
      var p = JSON.parse(raw);
      if (p && isHex(p.accent)) s.accent = p.accent;
      if (p && isHex(p.bg)) s.bg = p.bg;
      if (p && (p.logo === 'accent' || isHex(p.logo))) s.logo = p.logo;
    } catch (e) { /* storage blocked or corrupt: fall back to defaults */ }
    return s;
  }
  function save(s) {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
  }
  function isDefault(s) { return s.accent === DEFAULTS.accent && s.bg === DEFAULTS.bg && s.logo === DEFAULTS.logo; }

  /* ---------- apply ---------- */
  var state = load();
  var root = document.documentElement;

  function setMeta(color) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
    m.content = color;
  }

  function drawFavicon(s) {
    var link = document.querySelector('link[rel="icon"]');
    if (!link) return;
    if (!link.dataset.orig) link.dataset.orig = link.getAttribute('href');
    if (isDefault(s)) { link.setAttribute('href', link.dataset.orig); return; }
    var v = buildVars(s), img = new Image();
    img.onload = function () {
      try {
        var N = 96, c = document.createElement('canvas'); c.width = c.height = N;
        var g = c.getContext('2d'), r = N * 0.22;
        var grad = g.createLinearGradient(0, 0, N, N);
        grad.addColorStop(0, v['--surface2']); grad.addColorStop(1, v['--bg']);
        g.fillStyle = grad; g.beginPath();
        g.moveTo(r, 0); g.arcTo(N, 0, N, N, r); g.arcTo(N, N, 0, N, r); g.arcTo(0, N, 0, 0, r); g.arcTo(0, 0, N, 0, r);
        g.closePath(); g.fill();
        var m = document.createElement('canvas'); m.width = m.height = N;
        var mg = m.getContext('2d'), w = N * 0.7, h = w * img.height / img.width;
        mg.drawImage(img, (N - w) / 2, (N - h) / 2, w, h);
        mg.globalCompositeOperation = 'source-in'; mg.fillStyle = v['--logo-color']; mg.fillRect(0, 0, N, N);
        g.drawImage(m, 0, 0);
        link.setAttribute('href', c.toDataURL('image/png'));
      } catch (e) { /* canvas blocked: keep static favicon */ }
    };
    img.src = MARK_DATA;
  }

  function apply(s) {
    var vars = buildVars(s);
    for (var k in vars) if (Object.prototype.hasOwnProperty.call(vars, k)) root.style.setProperty(k, vars[k]);
    setMeta(s.bg);
    if (document.readyState !== 'loading') drawFavicon(s);
  }
  apply(state);

  /* ---------- picker UI ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in (attrs || {})) if (Object.prototype.hasOwnProperty.call(attrs, k)) {
      if (k === 'class') n.className = attrs[k]; else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  function buildUI() {
    var btn = el('button', { id: 'cb-style-btn', type: 'button', 'aria-label': 'Customize colors', 'aria-expanded': 'false', 'aria-controls': 'cb-style-panel' });
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4.1-4-7.2-9-7.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>';
    var panel = el('div', { id: 'cb-style-panel', role: 'dialog', 'aria-label': 'Color style', hidden: '' });
    var groups = {};

    function group(title, key, list, custom) {
      var wrap = el('div', { class: 'cb-group' }, [el('div', { class: 'cb-label' }, [title])]);
      var row = el('div', { class: 'cb-swatches' });
      list.forEach(function (item) {
        var isLogoAccent = item[1] === 'accent';
        var b = el('button', { type: 'button', class: 'cb-sw' + (isLogoAccent ? ' cb-sw-match' : ''), title: item[0], 'aria-label': item[0], 'data-key': key, 'data-val': item[1] });
        if (!isLogoAccent) b.style.background = item[1];
        b.addEventListener('click', function () { state[key] = item[1]; commit(); });
        row.appendChild(b);
      });
      if (custom) {
        var inp = el('input', { type: 'color', class: 'cb-custom', 'aria-label': 'Custom ' + title.toLowerCase(), title: 'Custom color' });
        inp.addEventListener('input', function () { if (isHex(inp.value)) { state[key] = inp.value; commit(true); } });
        inp.addEventListener('change', function () { save(state); drawFavicon(state); });
        row.appendChild(inp); groups[key + 'Input'] = inp;
      }
      wrap.appendChild(row); panel.appendChild(wrap);
    }

    panel.appendChild(el('div', { class: 'cb-title' }, ['Style']));
    group('Accent', 'accent', ACCENTS, true);
    group('Background', 'bg', BACKGROUNDS, true);
    group('Logo', 'logo', LOGOS, true);
    var reset = el('button', { type: 'button', class: 'cb-reset' }, ['Reset to Cobalt']);
    reset.addEventListener('click', function () { state = { accent: DEFAULTS.accent, bg: DEFAULTS.bg, logo: DEFAULTS.logo }; commit(); });
    panel.appendChild(reset);

    function sync() {
      Array.prototype.forEach.call(panel.querySelectorAll('.cb-sw'), function (b) {
        b.setAttribute('aria-pressed', String(state[b.getAttribute('data-key')] === b.getAttribute('data-val')));
      });
      if (groups.accentInput) groups.accentInput.value = state.accent;
      if (groups.bgInput) groups.bgInput.value = state.bg;
      if (groups.logoInput) groups.logoInput.value = state.logo === 'accent' ? toHex(toRgb(buildVars(state)['--accent-soft'])) : state.logo;
    }
    function commit(live) { apply(state); sync(); if (!live) { save(state); drawFavicon(state); } }

    function setOpen(open) {
      if (open) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(panel.hasAttribute('hidden')); });
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

    document.body.appendChild(panel); document.body.appendChild(btn);
    sync();
  }

  function ready() { buildUI(); drawFavicon(state); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
