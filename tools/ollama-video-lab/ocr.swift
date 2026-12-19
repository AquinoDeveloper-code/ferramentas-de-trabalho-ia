import Foundation
import Vision

// Keep the frame order even when Vision cannot read an individual sample.
let lines = CommandLine.arguments.dropFirst().map { path -> [String]? in
    autoreleasepool {
        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .accurate
        request.recognitionLanguages = ["en-US", "pt-BR"]
        request.usesLanguageCorrection = false
        let handler = VNImageRequestHandler(url: URL(fileURLWithPath: path), options: [:])
        do {
            try handler.perform([request])
            return (request.results ?? []).compactMap { observation in
                guard let candidate = observation.topCandidates(1).first,
                      candidate.confidence >= 0.5 else { return nil }
                return candidate.string
            }
        } catch {
            return nil
        }
    }
}
FileHandle.standardOutput.write(try JSONEncoder().encode(lines))
