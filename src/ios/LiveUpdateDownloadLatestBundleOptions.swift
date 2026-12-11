import Foundation

@objc public class LiveUpdateDownloadLatestBundleOptions: NSObject {
    private var channel: String?

    init(_ options: [String: Any]) {
        self.channel = options["channel"] as? String
    }

    func getChannel() -> String? {
        return channel
    }
}
