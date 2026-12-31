window.__SERENITY_REPORT_DATA__ = {
  "schemaVersion": 1,
  "summary": {
    "title": "Cucumber",
    "totalScenarios": 2,
    "outcomes": {
      "passed": 2,
      "failed": 0,
      "pending": 0,
      "skipped": 0,
      "compromised": 0,
      "error": 0
    },
    "duration": 883,
    "startedAt": "2026-12-31T18:55:00.945Z",
    "finishedAt": "2026-12-31T18:55:01.828Z",
    "testRunner": "Cucumber"
  },
  "scenarios": [
    {
      "name": "Basic expressions",
      "category": "Expressions",
      "outcome": "SUCCESS",
      "duration": 883,
      "startedAt": "2026-12-31T18:55:00.945Z",
      "source": {
        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
        "line": 26
      },
      "tags": [
        {
          "type": "capability",
          "name": "Mathjs-api"
        },
        {
          "type": "feature",
          "name": "Expressions"
        },
        {
          "type": "module",
          "name": "serenity-js-cucumber-template"
        }
      ],
      "activities": [],
      "executionHistory": [
        {
          "outcome": "SUCCESS",
          "run": "3590",
          "timestamp": "2026-08-18T15:35:59.430Z",
          "duration": 1067,
          "activities": []
        },
        {
          "outcome": "SUCCESS",
          "run": "3592",
          "timestamp": "2026-08-20T12:43:19.327Z",
          "duration": 1243,
          "activities": []
        },
        {
          "outcome": "SUCCESS",
          "run": "3594",
          "timestamp": "2026-12-31T18:55:00.945Z",
          "duration": 883,
          "activities": []
        }
      ],
      "narrative": "<p><a href=\"https://mathjs.org/\">math.js</a> is available as a RESTful API at <a href=\"https://api.mathjs.org/\">api.mathjs.org</a>.</p>\n<p>Evaluations can be done via GET or POST requests.\nThe duration per evaluation of this free service is limited to 10 seconds,\nwith a maximum of 10,000 requests per day.</p>\n",
      "description": "<p>Single expression requests can be evaluated using the <a href=\"https://api.mathjs.org/#get\">GET endpoint</a>.</p>\n",
      "cast": [
        {
          "name": "Sandra",
          "abilities": [
            {
              "name": "PerformActivities"
            },
            {
              "name": "AnswerQuestions"
            },
            {
              "name": "RaiseErrors"
            },
            {
              "name": "ScheduleWork",
              "details": "{\"scheduler\":{\"clock\":{\"timeAdjustment\":{\"milliseconds\":0}},\"interactionTimeout\":{\"milliseconds\":5000}}}"
            },
            {
              "name": "CallAnApi",
              "details": "{\"baseURL\":\"http://api.mathjs.org/v4/\",\"headers\":{\"common\":{\"Accept\":\"application/json, text/plain, */*\"}},\"timeout\":10000}"
            }
          ]
        }
      ],
      "scenarioOutline": {
        "template": "When Sandra requests evaluation of <expression>\nThen she should get <expected_result>",
        "parameters": [
          {
            "name": "Basic operators",
            "values": {
              "expression": "2 + 3",
              "expected_result": "5"
            },
            "outcome": "SUCCESS",
            "duration": 266,
            "activities": [
              {
                "name": "Before",
                "outcome": "SUCCESS",
                "duration": 1,
                "children": [],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.267Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
                  "line": 32
                }
              },
              {
                "name": "When Sandra requests evaluation of 2 + 3",
                "outcome": "SUCCESS",
                "duration": 238,
                "children": [
                  {
                    "name": "Sandra requests evaluation of \"2 + 3\"",
                    "outcome": "SUCCESS",
                    "duration": 215,
                    "children": [
                      {
                        "name": "Sandra sends a GET request to /v4?expr endpoint for URL-encoded expression: 2 + 3",
                        "outcome": "SUCCESS",
                        "duration": 194,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:00.280Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        },
                        "artifacts": [
                          {
                            "path": "test-runs/3594/serenity-js-cucumber-template-1/artifact-get-http---api-mathjs-org-v4-expr-2-2b3-cf8f2f9188.json",
                            "type": "screenshot"
                          }
                        ],
                        "restQuery": {
                          "method": "GET",
                          "url": "http://api.mathjs.org/v4?expr=2%2B3",
                          "requestHeaders": "Accept: application/json, text/plain, */*\nUser-Agent: axios/1.19.0\nAccept-Encoding: gzip, compress, deflate, br",
                          "statusCode": 200,
                          "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 1\ncontent-type: text/html; charset=utf-8\ndate: Thu, 31 Dec 2026 18:55:00 GMT\netag: W/\"1-rDR41po8gfpi5g9cNpYWWk5easQ\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=E6n%2Bpq5g%2Fd31RZA7lYj%2FQ5PRpFuVl2cBl23ahjippB0%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1798743300\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=E6n%2Bpq5g%2Fd31RZA7lYj%2FQ5PRpFuVl2cBl23ahjippB0%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1798743300\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 994941\nx-ratelimit-reset: 1798768271\nconnection: close",
                          "responseBody": "5"
                        }
                      },
                      {
                        "name": "Sandra ensures that the status of the last response does equal 200",
                        "outcome": "SUCCESS",
                        "duration": 1,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:00.484Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        }
                      }
                    ],
                    "type": "Task",
                    "startedAt": "2026-12-31T18:55:00.280Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 10,
                      "column": 27
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.268Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 15
                }
              },
              {
                "name": "Then she should get 5",
                "outcome": "SUCCESS",
                "duration": 14,
                "children": [
                  {
                    "name": "Sandra ensures that the body of the last response does equal 5",
                    "outcome": "SUCCESS",
                    "duration": 0,
                    "children": [],
                    "type": "Interaction",
                    "startedAt": "2026-12-31T18:55:00.509Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 15,
                      "column": 16
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.506Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 16
                }
              }
            ]
          },
          {
            "name": "Basic operators",
            "values": {
              "expression": "2 - 3",
              "expected_result": "-1"
            },
            "outcome": "SUCCESS",
            "duration": 200,
            "activities": [
              {
                "name": "Before",
                "outcome": "SUCCESS",
                "duration": 0,
                "children": [],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.535Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
                  "line": 32
                }
              },
              {
                "name": "When Sandra requests evaluation of 2 - 3",
                "outcome": "SUCCESS",
                "duration": 175,
                "children": [
                  {
                    "name": "Sandra requests evaluation of \"2 - 3\"",
                    "outcome": "SUCCESS",
                    "duration": 160,
                    "children": [
                      {
                        "name": "Sandra sends a GET request to /v4?expr endpoint for URL-encoded expression: 2 - 3",
                        "outcome": "SUCCESS",
                        "duration": 139,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:00.540Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        },
                        "artifacts": [
                          {
                            "path": "test-runs/3594/serenity-js-cucumber-template-1/artifact-get-http---api-mathjs-org-v4-expr-2-3-8807876f5e.json",
                            "type": "screenshot"
                          }
                        ],
                        "restQuery": {
                          "method": "GET",
                          "url": "http://api.mathjs.org/v4?expr=2-3",
                          "requestHeaders": "Accept: application/json, text/plain, */*\nUser-Agent: axios/1.19.0\nAccept-Encoding: gzip, compress, deflate, br",
                          "statusCode": 200,
                          "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 2\ncontent-type: text/html; charset=utf-8\ndate: Thu, 31 Dec 2026 18:55:00 GMT\netag: W/\"2-eYSwoOE5yrrbWvx3VtRz+zTSOBk\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=E6n%2Bpq5g%2Fd31RZA7lYj%2FQ5PRpFuVl2cBl23ahjippB0%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1798743300\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=E6n%2Bpq5g%2Fd31RZA7lYj%2FQ5PRpFuVl2cBl23ahjippB0%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1798743300\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 997387\nx-ratelimit-reset: 1798800752\nconnection: close",
                          "responseBody": "-1"
                        }
                      },
                      {
                        "name": "Sandra ensures that the status of the last response does equal 200",
                        "outcome": "SUCCESS",
                        "duration": 1,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:00.689Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        }
                      }
                    ],
                    "type": "Task",
                    "startedAt": "2026-12-31T18:55:00.540Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 10,
                      "column": 27
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.535Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 15
                }
              },
              {
                "name": "Then she should get -1",
                "outcome": "SUCCESS",
                "duration": 12,
                "children": [
                  {
                    "name": "Sandra ensures that the body of the last response does equal -1",
                    "outcome": "SUCCESS",
                    "duration": 0,
                    "children": [],
                    "type": "Interaction",
                    "startedAt": "2026-12-31T18:55:00.713Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 15,
                      "column": 16
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.711Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 16
                }
              }
            ]
          },
          {
            "name": "Order of operations",
            "values": {
              "expression": "2 * 2 + 2",
              "expected_result": "6"
            },
            "outcome": "SUCCESS",
            "duration": 208,
            "activities": [
              {
                "name": "Before",
                "outcome": "SUCCESS",
                "duration": 1,
                "children": [],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.736Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
                  "line": 32
                }
              },
              {
                "name": "When Sandra requests evaluation of 2 * 2 + 2",
                "outcome": "SUCCESS",
                "duration": 183,
                "children": [
                  {
                    "name": "Sandra requests evaluation of \"2 * 2 + 2\"",
                    "outcome": "SUCCESS",
                    "duration": 169,
                    "children": [
                      {
                        "name": "Sandra sends a GET request to /v4?expr endpoint for URL-encoded expression: 2 * 2 + 2",
                        "outcome": "SUCCESS",
                        "duration": 148,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:00.741Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        },
                        "artifacts": [
                          {
                            "path": "test-runs/3594/serenity-js-cucumber-template-1/artifact-get-http---api-mathjs-org-v4-expr-2-2-2b2-914df7445c.json",
                            "type": "screenshot"
                          }
                        ],
                        "restQuery": {
                          "method": "GET",
                          "url": "http://api.mathjs.org/v4?expr=2*2%2B2",
                          "requestHeaders": "Accept: application/json, text/plain, */*\nUser-Agent: axios/1.19.0\nAccept-Encoding: gzip, compress, deflate, br",
                          "statusCode": 200,
                          "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 1\ncontent-type: text/html; charset=utf-8\ndate: Thu, 31 Dec 2026 18:55:00 GMT\netag: W/\"1-wd/ZbuqMwrYnhSdbyjisJhJW4ng\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=E6n%2Bpq5g%2Fd31RZA7lYj%2FQ5PRpFuVl2cBl23ahjippB0%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1798743300\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=E6n%2Bpq5g%2Fd31RZA7lYj%2FQ5PRpFuVl2cBl23ahjippB0%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1798743300\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 997196\nx-ratelimit-reset: 1798794481\nconnection: close",
                          "responseBody": "6"
                        }
                      },
                      {
                        "name": "Sandra ensures that the status of the last response does equal 200",
                        "outcome": "SUCCESS",
                        "duration": 1,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:00.899Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        }
                      }
                    ],
                    "type": "Task",
                    "startedAt": "2026-12-31T18:55:00.741Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 10,
                      "column": 27
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.737Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 15
                }
              },
              {
                "name": "Then she should get 6",
                "outcome": "SUCCESS",
                "duration": 12,
                "children": [
                  {
                    "name": "Sandra ensures that the body of the last response does equal 6",
                    "outcome": "SUCCESS",
                    "duration": 0,
                    "children": [],
                    "type": "Interaction",
                    "startedAt": "2026-12-31T18:55:00.922Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 15,
                      "column": 16
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.921Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 16
                }
              }
            ]
          },
          {
            "name": "Order of operations",
            "values": {
              "expression": "2 + 2 * 2",
              "expected_result": "6"
            },
            "outcome": "SUCCESS",
            "duration": 209,
            "activities": [
              {
                "name": "Before",
                "outcome": "SUCCESS",
                "duration": 0,
                "children": [],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.946Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
                  "line": 32
                }
              },
              {
                "name": "When Sandra requests evaluation of 2 + 2 * 2",
                "outcome": "SUCCESS",
                "duration": 185,
                "children": [
                  {
                    "name": "Sandra requests evaluation of \"2 + 2 * 2\"",
                    "outcome": "SUCCESS",
                    "duration": 172,
                    "children": [
                      {
                        "name": "Sandra sends a GET request to /v4?expr endpoint for URL-encoded expression: 2 + 2 * 2",
                        "outcome": "SUCCESS",
                        "duration": 150,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:00.949Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        },
                        "artifacts": [
                          {
                            "path": "test-runs/3594/serenity-js-cucumber-template-1/artifact-get-http---api-mathjs-org-v4-expr-2-2b2-2-6b71642847.json",
                            "type": "screenshot"
                          }
                        ],
                        "restQuery": {
                          "method": "GET",
                          "url": "http://api.mathjs.org/v4?expr=2%2B2*2",
                          "requestHeaders": "Accept: application/json, text/plain, */*\nUser-Agent: axios/1.19.0\nAccept-Encoding: gzip, compress, deflate, br",
                          "statusCode": 200,
                          "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 1\ncontent-type: text/html; charset=utf-8\ndate: Thu, 31 Dec 2026 18:55:01 GMT\netag: W/\"1-wd/ZbuqMwrYnhSdbyjisJhJW4ng\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=9QIvA%2FAceSqSVCv5s0RnZIXScXLlgaw%2Bn9ZFczusatk%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1798743301\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=9QIvA%2FAceSqSVCv5s0RnZIXScXLlgaw%2Bn9ZFczusatk%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1798743301\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 995113\nx-ratelimit-reset: 1798768262\nconnection: close",
                          "responseBody": "6"
                        }
                      },
                      {
                        "name": "Sandra ensures that the status of the last response does equal 200",
                        "outcome": "SUCCESS",
                        "duration": 0,
                        "children": [],
                        "type": "Interaction",
                        "startedAt": "2026-12-31T18:55:01.110Z",
                        "location": {
                          "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                          "line": 10,
                          "column": 27
                        }
                      }
                    ],
                    "type": "Task",
                    "startedAt": "2026-12-31T18:55:00.949Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 10,
                      "column": 27
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:00.946Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 15
                }
              },
              {
                "name": "Then she should get 6",
                "outcome": "SUCCESS",
                "duration": 12,
                "children": [
                  {
                    "name": "Sandra ensures that the body of the last response does equal 6",
                    "outcome": "SUCCESS",
                    "duration": 0,
                    "children": [],
                    "type": "Interaction",
                    "startedAt": "2026-12-31T18:55:01.133Z",
                    "location": {
                      "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                      "line": 15,
                      "column": 16
                    }
                  }
                ],
                "type": "Task",
                "startedAt": "2026-12-31T18:55:01.131Z",
                "location": {
                  "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                  "line": 16
                }
              }
            ]
          }
        ]
      }
    },
    {
      "name": "Multiple expressions",
      "category": "Expressions",
      "outcome": "SUCCESS",
      "duration": 204,
      "startedAt": "2026-12-31T18:55:01.155Z",
      "source": {
        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
        "line": 30
      },
      "tags": [
        {
          "type": "capability",
          "name": "Mathjs-api"
        },
        {
          "type": "feature",
          "name": "Expressions"
        },
        {
          "type": "module",
          "name": "serenity-js-cucumber-template"
        }
      ],
      "activities": [
        {
          "name": "Before",
          "outcome": "SUCCESS",
          "duration": 1,
          "children": [],
          "type": "Task",
          "startedAt": "2026-12-31T18:55:01.155Z",
          "location": {
            "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
            "line": 32
          }
        },
        {
          "name": "When Sandra requests evaluation of:\n| expression |\n| 2 + 3      |\n| 2 - 3      |\n| 2 * 2 + 2  |\n| 2 + 2 * 2  |",
          "outcome": "SUCCESS",
          "duration": 176,
          "children": [
            {
              "name": "Sandra requests evaluation of multiple expressions",
              "outcome": "SUCCESS",
              "duration": 162,
              "children": [
                {
                  "name": "Sandra sends a POST request to '/v4'",
                  "outcome": "SUCCESS",
                  "duration": 140,
                  "children": [],
                  "type": "Interaction",
                  "startedAt": "2026-12-31T18:55:01.162Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 20,
                    "column": 27
                  },
                  "artifacts": [
                    {
                      "path": "test-runs/3594/serenity-js-cucumber-template-1/artifact-post-http---api-mathjs-org-v4-5fd5e336f0.json",
                      "type": "screenshot"
                    }
                  ],
                  "restQuery": {
                    "method": "POST",
                    "url": "http://api.mathjs.org/v4",
                    "requestHeaders": "Accept: application/json, text/plain, */*\nContent-Type: application/json\nUser-Agent: axios/1.19.0\nContent-Length: 50\nAccept-Encoding: gzip, compress, deflate, br",
                    "requestBody": "{\"expr\":[\"2 + 3\",\"2 - 3\",\"2 * 2 + 2\",\"2 + 2 * 2\"]}",
                    "statusCode": 200,
                    "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 42\ncontent-type: application/json; charset=utf-8\ndate: Thu, 31 Dec 2026 18:55:01 GMT\netag: W/\"2a-25tc5YISkPLz5nqHaq97u28qC20\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=9QIvA%2FAceSqSVCv5s0RnZIXScXLlgaw%2Bn9ZFczusatk%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1798743301\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=9QIvA%2FAceSqSVCv5s0RnZIXScXLlgaw%2Bn9ZFczusatk%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1798743301\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 994940\nx-ratelimit-reset: 1798768271\nconnection: close",
                    "responseBody": "{\n    \"result\": [\n        \"5\",\n        \"-1\",\n        \"6\",\n        \"6\"\n    ],\n    \"error\": null\n}"
                  }
                },
                {
                  "name": "Sandra ensures that the status of the last response does equal 200",
                  "outcome": "SUCCESS",
                  "duration": 1,
                  "children": [],
                  "type": "Interaction",
                  "startedAt": "2026-12-31T18:55:01.312Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 20,
                    "column": 27
                  }
                }
              ],
              "type": "Task",
              "startedAt": "2026-12-31T18:55:01.161Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                "line": 20,
                "column": 27
              }
            }
          ],
          "type": "Task",
          "startedAt": "2026-12-31T18:55:01.158Z",
          "location": {
            "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
            "line": 34
          }
        },
        {
          "name": "Then she should get following results:\n| expected_result |\n| 5               |\n| -1              |\n| 6               |\n| 6               |",
          "outcome": "SUCCESS",
          "duration": 13,
          "children": [
            {
              "name": "Sandra ensures that the body of the last response does have property result that does equal [ \"5\", \"-1\", \"6\", \"6\" ]",
              "outcome": "SUCCESS",
              "duration": 2,
              "children": [],
              "type": "Interaction",
              "startedAt": "2026-12-31T18:55:01.336Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                "line": 25,
                "column": 16
              }
            }
          ],
          "type": "Task",
          "startedAt": "2026-12-31T18:55:01.335Z",
          "location": {
            "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
            "line": 40
          }
        }
      ],
      "executionHistory": [
        {
          "outcome": "SUCCESS",
          "run": "3590",
          "timestamp": "2026-08-18T15:35:59.430Z",
          "duration": 186,
          "activities": [
            {
              "name": "Before",
              "outcome": "SUCCESS",
              "duration": 0,
              "children": [],
              "type": "Task",
              "startedAt": "2026-08-18T15:35:59.613Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
                "line": 32
              }
            },
            {
              "name": "When Sandra requests evaluation of:\n| expression |\n| 2 + 3      |\n| 2 - 3      |\n| 2 * 2 + 2  |\n| 2 + 2 * 2  |",
              "outcome": "SUCCESS",
              "duration": 154,
              "children": [
                {
                  "name": "Sandra requests evaluation of multiple expressions",
                  "outcome": "SUCCESS",
                  "duration": 139,
                  "children": [
                    {
                      "name": "Sandra sends a POST request to '/v4'",
                      "outcome": "SUCCESS",
                      "duration": 116,
                      "children": [],
                      "type": "Interaction",
                      "startedAt": "2026-08-18T15:35:59.622Z",
                      "location": {
                        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                        "line": 20,
                        "column": 27
                      },
                      "artifacts": [
                        {
                          "path": "test-runs/3590/serenity-js-cucumber-template-1/artifact-post-http---api-mathjs-org-v4-e11512a834.json",
                          "type": "screenshot"
                        }
                      ],
                      "restQuery": {
                        "method": "POST",
                        "url": "http://api.mathjs.org/v4",
                        "requestHeaders": "Accept: application/json, text/plain, */*\nContent-Type: application/json\nUser-Agent: axios/1.19.0\nContent-Length: 50\nAccept-Encoding: gzip, compress, deflate, br",
                        "requestBody": "{\"expr\":[\"2 + 3\",\"2 - 3\",\"2 * 2 + 2\",\"2 + 2 * 2\"]}",
                        "statusCode": 200,
                        "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 42\ncontent-type: application/json; charset=utf-8\ndate: Tue, 18 Aug 2026 15:35:59 GMT\netag: W/\"2a-25tc5YISkPLz5nqHaq97u28qC20\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=MF%2FL6Mpz7UeiyKWn5kq825jmxFvpLVaa0E106gwiUhM%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1787067359\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=MF%2FL6Mpz7UeiyKWn5kq825jmxFvpLVaa0E106gwiUhM%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1787067359\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 996057\nx-ratelimit-reset: 1787071847\nconnection: close",
                        "responseBody": "{\n    \"result\": [\n        \"5\",\n        \"-1\",\n        \"6\",\n        \"6\"\n    ],\n    \"error\": null\n}"
                      }
                    },
                    {
                      "name": "Sandra ensures that the status of the last response does equal 200",
                      "outcome": "SUCCESS",
                      "duration": 1,
                      "children": [],
                      "type": "Interaction",
                      "startedAt": "2026-08-18T15:35:59.749Z",
                      "location": {
                        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                        "line": 20,
                        "column": 27
                      }
                    }
                  ],
                  "type": "Task",
                  "startedAt": "2026-08-18T15:35:59.621Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 20,
                    "column": 27
                  }
                }
              ],
              "type": "Task",
              "startedAt": "2026-08-18T15:35:59.617Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                "line": 34
              }
            },
            {
              "name": "Then she should get following results:\n| expected_result |\n| 5               |\n| -1              |\n| 6               |\n| 6               |",
              "outcome": "SUCCESS",
              "duration": 15,
              "children": [
                {
                  "name": "Sandra ensures that the body of the last response does have property result that does equal [ \"5\", \"-1\", \"6\", \"6\" ]",
                  "outcome": "SUCCESS",
                  "duration": 1,
                  "children": [],
                  "type": "Interaction",
                  "startedAt": "2026-08-18T15:35:59.775Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 25,
                    "column": 16
                  }
                }
              ],
              "type": "Task",
              "startedAt": "2026-08-18T15:35:59.772Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                "line": 40
              }
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "3592",
          "timestamp": "2026-08-20T12:43:19.327Z",
          "duration": 241,
          "activities": [
            {
              "name": "Before",
              "outcome": "SUCCESS",
              "duration": 1,
              "children": [],
              "type": "Task",
              "startedAt": "2026-08-20T12:43:19.566Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
                "line": 32
              }
            },
            {
              "name": "When Sandra requests evaluation of:\n| expression |\n| 2 + 3      |\n| 2 - 3      |\n| 2 * 2 + 2  |\n| 2 + 2 * 2  |",
              "outcome": "SUCCESS",
              "duration": 209,
              "children": [
                {
                  "name": "Sandra requests evaluation of multiple expressions",
                  "outcome": "SUCCESS",
                  "duration": 193,
                  "children": [
                    {
                      "name": "Sandra sends a POST request to '/v4'",
                      "outcome": "SUCCESS",
                      "duration": 171,
                      "children": [],
                      "type": "Interaction",
                      "startedAt": "2026-08-20T12:43:19.576Z",
                      "location": {
                        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                        "line": 20,
                        "column": 27
                      },
                      "artifacts": [
                        {
                          "path": "test-runs/3592/serenity-js-cucumber-template-1/artifact-post-http---api-mathjs-org-v4-a91718eed9.json",
                          "type": "screenshot"
                        }
                      ],
                      "restQuery": {
                        "method": "POST",
                        "url": "http://api.mathjs.org/v4",
                        "requestHeaders": "Accept: application/json, text/plain, */*\nContent-Type: application/json\nUser-Agent: axios/1.19.0\nContent-Length: 50\nAccept-Encoding: gzip, compress, deflate, br",
                        "requestBody": "{\"expr\":[\"2 + 3\",\"2 - 3\",\"2 * 2 + 2\",\"2 + 2 * 2\"]}",
                        "statusCode": 200,
                        "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 42\ncontent-type: application/json; charset=utf-8\ndate: Thu, 20 Aug 2026 12:43:19 GMT\netag: W/\"2a-25tc5YISkPLz5nqHaq97u28qC20\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=C4gLhNE3oSQB4DW9xBwsQPvwLiVQXRtUO3%2BOJ6Q1EhI%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1787229799\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=C4gLhNE3oSQB4DW9xBwsQPvwLiVQXRtUO3%2BOJ6Q1EhI%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1787229799\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 997445\nx-ratelimit-reset: 1787269013\nconnection: close",
                        "responseBody": "{\n    \"result\": [\n        \"5\",\n        \"-1\",\n        \"6\",\n        \"6\"\n    ],\n    \"error\": null\n}"
                      }
                    },
                    {
                      "name": "Sandra ensures that the status of the last response does equal 200",
                      "outcome": "SUCCESS",
                      "duration": 1,
                      "children": [],
                      "type": "Interaction",
                      "startedAt": "2026-08-20T12:43:19.758Z",
                      "location": {
                        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                        "line": 20,
                        "column": 27
                      }
                    }
                  ],
                  "type": "Task",
                  "startedAt": "2026-08-20T12:43:19.576Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 20,
                    "column": 27
                  }
                }
              ],
              "type": "Task",
              "startedAt": "2026-08-20T12:43:19.571Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                "line": 34
              }
            },
            {
              "name": "Then she should get following results:\n| expected_result |\n| 5               |\n| -1              |\n| 6               |\n| 6               |",
              "outcome": "SUCCESS",
              "duration": 15,
              "children": [
                {
                  "name": "Sandra ensures that the body of the last response does have property result that does equal [ \"5\", \"-1\", \"6\", \"6\" ]",
                  "outcome": "SUCCESS",
                  "duration": 1,
                  "children": [],
                  "type": "Interaction",
                  "startedAt": "2026-08-20T12:43:19.784Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 25,
                    "column": 16
                  }
                }
              ],
              "type": "Task",
              "startedAt": "2026-08-20T12:43:19.781Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                "line": 40
              }
            }
          ]
        },
        {
          "outcome": "SUCCESS",
          "run": "3594",
          "timestamp": "2026-12-31T18:55:00.945Z",
          "duration": 204,
          "activities": [
            {
              "name": "Before",
              "outcome": "SUCCESS",
              "duration": 1,
              "children": [],
              "type": "Task",
              "startedAt": "2026-12-31T18:55:01.155Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/support/serenity.config.ts",
                "line": 32
              }
            },
            {
              "name": "When Sandra requests evaluation of:\n| expression |\n| 2 + 3      |\n| 2 - 3      |\n| 2 * 2 + 2  |\n| 2 + 2 * 2  |",
              "outcome": "SUCCESS",
              "duration": 176,
              "children": [
                {
                  "name": "Sandra requests evaluation of multiple expressions",
                  "outcome": "SUCCESS",
                  "duration": 162,
                  "children": [
                    {
                      "name": "Sandra sends a POST request to '/v4'",
                      "outcome": "SUCCESS",
                      "duration": 140,
                      "children": [],
                      "type": "Interaction",
                      "startedAt": "2026-12-31T18:55:01.162Z",
                      "location": {
                        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                        "line": 20,
                        "column": 27
                      },
                      "artifacts": [
                        {
                          "path": "test-runs/3594/serenity-js-cucumber-template-1/artifact-post-http---api-mathjs-org-v4-5fd5e336f0.json",
                          "type": "screenshot"
                        }
                      ],
                      "restQuery": {
                        "method": "POST",
                        "url": "http://api.mathjs.org/v4",
                        "requestHeaders": "Accept: application/json, text/plain, */*\nContent-Type: application/json\nUser-Agent: axios/1.19.0\nContent-Length: 50\nAccept-Encoding: gzip, compress, deflate, br",
                        "requestBody": "{\"expr\":[\"2 + 3\",\"2 - 3\",\"2 * 2 + 2\",\"2 + 2 * 2\"]}",
                        "statusCode": 200,
                        "responseHeaders": "access-control-allow-headers: Content-Type, X-Requested-With\naccess-control-allow-methods: GET, POST, OPTIONS\naccess-control-allow-origin: *\ncontent-length: 42\ncontent-type: application/json; charset=utf-8\ndate: Thu, 31 Dec 2026 18:55:01 GMT\netag: W/\"2a-25tc5YISkPLz5nqHaq97u28qC20\"\nnel: {\"report_to\":\"heroku-nel\",\"response_headers\":[\"Via\"],\"max_age\":3600,\"success_fraction\":0.01,\"failure_fraction\":0.1}\nreport-to: {\"group\":\"heroku-nel\",\"endpoints\":[{\"url\":\"https://nel.heroku.com/reports?s=9QIvA%2FAceSqSVCv5s0RnZIXScXLlgaw%2Bn9ZFczusatk%3D\\u0026sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add\\u0026ts=1798743301\"}],\"max_age\":3600}\nreporting-endpoints: heroku-nel=\"https://nel.heroku.com/reports?s=9QIvA%2FAceSqSVCv5s0RnZIXScXLlgaw%2Bn9ZFczusatk%3D&sid=c46efe9b-d3d2-4a0c-8c76-bfafa16c5add&ts=1798743301\"\nserver: Heroku\nvary: Accept-Encoding\nvia: 1.1 heroku-router\nx-powered-by: Express\nx-ratelimit-limit: 1000000\nx-ratelimit-remaining: 994940\nx-ratelimit-reset: 1798768271\nconnection: close",
                        "responseBody": "{\n    \"result\": [\n        \"5\",\n        \"-1\",\n        \"6\",\n        \"6\"\n    ],\n    \"error\": null\n}"
                      }
                    },
                    {
                      "name": "Sandra ensures that the status of the last response does equal 200",
                      "outcome": "SUCCESS",
                      "duration": 1,
                      "children": [],
                      "type": "Interaction",
                      "startedAt": "2026-12-31T18:55:01.312Z",
                      "location": {
                        "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                        "line": 20,
                        "column": 27
                      }
                    }
                  ],
                  "type": "Task",
                  "startedAt": "2026-12-31T18:55:01.161Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 20,
                    "column": 27
                  }
                }
              ],
              "type": "Task",
              "startedAt": "2026-12-31T18:55:01.158Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                "line": 34
              }
            },
            {
              "name": "Then she should get following results:\n| expected_result |\n| 5               |\n| -1              |\n| 6               |\n| 6               |",
              "outcome": "SUCCESS",
              "duration": 13,
              "children": [
                {
                  "name": "Sandra ensures that the body of the last response does have property result that does equal [ \"5\", \"-1\", \"6\", \"6\" ]",
                  "outcome": "SUCCESS",
                  "duration": 2,
                  "children": [],
                  "type": "Interaction",
                  "startedAt": "2026-12-31T18:55:01.336Z",
                  "location": {
                    "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/step_definitions/expressions.steps.ts",
                    "line": 25,
                    "column": 16
                  }
                }
              ],
              "type": "Task",
              "startedAt": "2026-12-31T18:55:01.335Z",
              "location": {
                "path": "/__w/serenity-js-cucumber-template/serenity-js-cucumber-template/features/mathjs-api/expressions.feature",
                "line": 40
              }
            }
          ]
        }
      ],
      "narrative": "<p><a href=\"https://mathjs.org/\">math.js</a> is available as a RESTful API at <a href=\"https://api.mathjs.org/\">api.mathjs.org</a>.</p>\n<p>Evaluations can be done via GET or POST requests.\nThe duration per evaluation of this free service is limited to 10 seconds,\nwith a maximum of 10,000 requests per day.</p>\n",
      "description": "<p>Requests to evaluate multiple expression should be sent to the <a href=\"https://api.mathjs.org/#post\">POST endpoint</a>.</p>\n",
      "cast": [
        {
          "name": "Sandra",
          "abilities": [
            {
              "name": "PerformActivities"
            },
            {
              "name": "AnswerQuestions"
            },
            {
              "name": "RaiseErrors"
            },
            {
              "name": "ScheduleWork",
              "details": "{\"scheduler\":{\"clock\":{\"timeAdjustment\":{\"milliseconds\":0}},\"interactionTimeout\":{\"milliseconds\":5000}}}"
            },
            {
              "name": "CallAnApi",
              "details": "{\"baseURL\":\"http://api.mathjs.org/v4/\",\"headers\":{\"common\":{\"Accept\":\"application/json, text/plain, */*\"}},\"timeout\":10000}"
            }
          ]
        }
      ]
    }
  ],
  "history": [
    {
      "timestamp": "2026-08-18T15:35:59.430Z",
      "duration": 1067,
      "outcomes": {
        "passed": 2,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "3590",
      "slowest": 1067,
      "fastest": 186,
      "average": 627,
      "commit": "786b4a795f7686592bcad93ebcc0be89a6272a2d",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-cucumber-template/actions/runs/32155269801",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-cucumber-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-08-20T12:43:19.327Z",
      "duration": 1243,
      "outcomes": {
        "passed": 2,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "3592",
      "slowest": 1243,
      "fastest": 241,
      "average": 742,
      "commit": "53bb00fec6a6785c7fbdb00237d4da182e035802",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-cucumber-template/actions/runs/32370212205",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-cucumber-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    },
    {
      "timestamp": "2026-12-31T18:55:00.945Z",
      "duration": 883,
      "outcomes": {
        "passed": 2,
        "failed": 0,
        "pending": 0,
        "skipped": 0,
        "compromised": 0,
        "error": 0
      },
      "label": "3594",
      "slowest": 883,
      "fastest": 204,
      "average": 544,
      "commit": "747e179d135cb0f1c1ebb35f153a0ca373d33a32",
      "branch": "main",
      "ciJobUrl": "https://github.com/serenity-js/serenity-js-cucumber-template/actions/runs/53020605859",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-cucumber-template",
      "score": {
        "confidence": 100,
        "passRate": 100,
        "consistency": 100,
        "completeness": 100
      }
    }
  ],
  "tags": [
    {
      "type": "capability",
      "name": "Mathjs-api",
      "scenarioCount": 2,
      "passed": 2,
      "failed": 0,
      "skipped": 0
    },
    {
      "type": "feature",
      "name": "Expressions",
      "scenarioCount": 2,
      "passed": 2,
      "failed": 0,
      "skipped": 0
    },
    {
      "type": "module",
      "name": "serenity-js-cucumber-template",
      "scenarioCount": 2,
      "passed": 2,
      "failed": 0,
      "skipped": 0
    }
  ],
  "inconsistentTests": [],
  "newFailures": [],
  "newPasses": [],
  "systemContext": {
    "nodeVersion": "v24.19.0",
    "os": {
      "name": "linux",
      "version": "7.0.0-1021-aws",
      "arch": "x64"
    },
    "serenityVersion": "3.45.7",
    "testRunner": {
      "name": "Cucumber",
      "version": "13.2.1"
    },
    "browsers": [],
    "ci": {
      "provider": "GitHub Actions",
      "buildNumber": "3594",
      "branch": "main",
      "commit": "747e179d135cb0f1c1ebb35f153a0ca373d33a32",
      "commitMessage": "chore(deps): declare tiny-types ^2.2.0 (#1026)",
      "commitAuthor": "Serenity/JS Agent",
      "jobUrl": "https://github.com/serenity-js/serenity-js-cucumber-template/actions/runs/53020605859",
      "workflow": "build",
      "repositoryUrl": "https://github.com/serenity-js/serenity-js-cucumber-template",
      "triggeredBy": "jan-molak"
    },
    "projectName": "@serenity-js/serenity-js-cucumber-template",
    "packageManager": "npm"
  },
  "capabilities": {
    "type": "directory",
    "name": "features",
    "outcomes": {
      "passed": 2,
      "failed": 0,
      "pending": 0,
      "skipped": 0,
      "compromised": 0,
      "error": 0
    },
    "scenarioCount": 2,
    "children": [
      {
        "type": "directory",
        "name": "mathjs-api",
        "outcomes": {
          "passed": 2,
          "failed": 0,
          "pending": 0,
          "skipped": 0,
          "compromised": 0,
          "error": 0
        },
        "scenarioCount": 2,
        "children": [
          {
            "type": "file",
            "name": "expressions",
            "outcomes": {
              "passed": 2,
              "failed": 0,
              "pending": 0,
              "skipped": 0,
              "compromised": 0,
              "error": 0
            },
            "scenarioCount": 2,
            "scenarios": [
              {
                "name": "Basic expressions",
                "outcome": "SUCCESS",
                "executionHistory": [
                  "SUCCESS",
                  "SUCCESS",
                  "SUCCESS"
                ]
              },
              {
                "name": "Multiple expressions",
                "outcome": "SUCCESS",
                "executionHistory": [
                  "SUCCESS",
                  "SUCCESS",
                  "SUCCESS"
                ]
              }
            ],
            "narrative": "[math.js](https://mathjs.org/) is available as a RESTful API at [api.mathjs.org](https://api.mathjs.org/).\n\nEvaluations can be done via GET or POST requests.\nThe duration per evaluation of this free service is limited to 10 seconds,\nwith a maximum of 10,000 requests per day.",
            "score": {
              "confidence": 100,
              "passRate": 100,
              "completeness": 100,
              "consistency": 100
            }
          }
        ],
        "score": {
          "confidence": 100,
          "passRate": 100,
          "completeness": 100,
          "consistency": 100
        }
      }
    ],
    "score": {
      "confidence": 100,
      "passRate": 100,
      "completeness": 100,
      "consistency": 100
    }
  },
  "specDirectory": "features"
};
