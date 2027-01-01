param(
  [string]$Language = "en-US"
)

$ErrorActionPreference = "Stop"

try {
  Add-Type -AssemblyName System.Speech
  $speechAssembly = [System.Speech.Recognition.SpeechRecognitionEngine].Assembly.Location
  Add-Type -ReferencedAssemblies $speechAssembly -TypeDefinition @"
using System;
using System.Globalization;
using System.Speech.Recognition;
using System.Text;
using System.Threading;

public sealed class VoidLocalSpeechWorker
{
    private readonly SpeechRecognitionEngine engine;
    private readonly ManualResetEvent recognitionCompleted = new ManualResetEvent(false);
    private readonly object outputLock = new object();

    public VoidLocalSpeechWorker(SpeechRecognitionEngine speechEngine)
    {
        engine = speechEngine;
        engine.SpeechRecognized += HandleSpeechRecognized;
        engine.RecognizeCompleted += HandleRecognizeCompleted;
    }

    public void Start()
    {
        engine.SetInputToDefaultAudioDevice();
        engine.RecognizeAsync(RecognizeMode.Multiple);
    }

    public bool Stop(int timeoutMilliseconds)
    {
        engine.RecognizeAsyncCancel();
        bool stopped = recognitionCompleted.WaitOne(timeoutMilliseconds);
        engine.Dispose();
        recognitionCompleted.Dispose();
        return stopped;
    }

    private void HandleRecognizeCompleted(object sender, RecognizeCompletedEventArgs eventArgs)
    {
        recognitionCompleted.Set();
    }

    private void HandleSpeechRecognized(object sender, SpeechRecognizedEventArgs eventArgs)
    {
        string text = eventArgs.Result.Text;
        if (eventArgs.Result.Confidence < 0.25f || String.IsNullOrWhiteSpace(text))
        {
            return;
        }

        string json = "{\"type\":\"transcript\",\"text\":\"" + EscapeJson(text.Trim()) +
            "\",\"confidence\":" + eventArgs.Result.Confidence.ToString(CultureInfo.InvariantCulture) + "}";
        lock (outputLock)
        {
            Console.Out.WriteLine(json);
            Console.Out.Flush();
        }
    }

    private static string EscapeJson(string value)
    {
        StringBuilder escaped = new StringBuilder(value.Length);
        foreach (char character in value)
        {
            switch (character)
            {
                case '"': escaped.Append("\\\""); break;
                case '\\': escaped.Append("\\\\"); break;
                case '\b': escaped.Append("\\b"); break;
                case '\f': escaped.Append("\\f"); break;
                case '\n': escaped.Append("\\n"); break;
                case '\r': escaped.Append("\\r"); break;
                case '\t': escaped.Append("\\t"); break;
                default:
                    if (character < 0x20)
                    {
                        escaped.Append("\\u").Append(((int)character).ToString("x4", CultureInfo.InvariantCulture));
                    }
                    else
                    {
                        escaped.Append(character);
                    }
                    break;
            }
        }
        return escaped.ToString();
    }
}
"@

  $requestedCulture = [System.Globalization.CultureInfo]::GetCultureInfo($Language)
  $recognizers = [System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers()
  $recognizerInfo = $recognizers | Where-Object { $_.Culture.Name -eq $requestedCulture.Name } | Select-Object -First 1
  if (-not $recognizerInfo) {
    $recognizerInfo = $recognizers | Where-Object {
      $_.Culture.TwoLetterISOLanguageName -eq $requestedCulture.TwoLetterISOLanguageName
    } | Select-Object -First 1
  }
  if (-not $recognizerInfo) {
    throw "No installed Windows speech recognizer supports $Language. Install a matching Windows speech language pack."
  }

  $engine = [System.Speech.Recognition.SpeechRecognitionEngine]::new($recognizerInfo)
  $engine.LoadGrammar([System.Speech.Recognition.DictationGrammar]::new())
  $worker = [VoidLocalSpeechWorker]::new($engine)
  $worker.Start()
  [Console]::Out.WriteLine((@{ type = "ready"; language = $recognizerInfo.Culture.Name } | ConvertTo-Json -Compress))
  [Console]::Out.Flush()

  while ($true) {
    $command = [Console]::In.ReadLine()
    if ($null -eq $command -or $command -eq "stop") { break }
  }

  if (-not $worker.Stop(3000)) {
    throw "Local speech recognition did not stop in time."
  }
} catch {
  [Console]::Out.WriteLine((@{ type = "error"; message = $_.Exception.Message } | ConvertTo-Json -Compress))
  [Console]::Out.Flush()
  exit 1
}
