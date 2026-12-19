#import <Foundation/Foundation.h>
#import <AVFoundation/AVFoundation.h>
#import <ImageIO/ImageIO.h>
#import <Vision/Vision.h>
#import <sys/sysctl.h>
int main(int argc, const char *argv[]) {
 @autoreleasepool {
  if (argc!=4) return 2;
  NSString *path=[NSString stringWithUTF8String:argv[1]];
  NSURL *url=[NSURL fileURLWithPath:path];
  AVURLAsset *asset=[AVURLAsset URLAssetWithURL:url options:@{AVURLAssetPreferPreciseDurationAndTimingKey:@YES}];
  AVAssetImageGenerator *gen=[AVAssetImageGenerator assetImageGeneratorWithAsset:asset];
  gen.maximumSize=CGSizeMake(640,640);
  gen.appliesPreferredTrackTransform=YES;
  gen.requestedTimeToleranceBefore=kCMTimeZero;
  gen.requestedTimeToleranceAfter=kCMTimeZero;
  NSArray *ts=[NSJSONSerialization JSONObjectWithData:[NSData dataWithContentsOfFile:[NSString stringWithUTF8String:argv[2]]] options:0 error:NULL];
  NSString *out=[NSString stringWithUTF8String:argv[3]];
  NSUInteger index=0;
  for (NSNumber *n in ts) @autoreleasepool {
   int level=0; size_t len=sizeof(level);
   if(sysctlbyname("kern.memorystatus_vm_pressure_level",&level,&len,NULL,0) || level>2) return 3;
   NSError *err=nil; CMTime actual;
   CGImageRef im=[gen copyCGImageAtTime:CMTimeMakeWithSeconds([n doubleValue],60000) actualTime:&actual error:&err];
   if (!im) {NSLog(@"%@",err); return 4;}
   NSString *fname=[NSString stringWithFormat:@"frame-%04lu.jpg",(unsigned long)index++];
   NSURL *jpg=[NSURL fileURLWithPath:[out stringByAppendingPathComponent:fname]];
   CGImageDestinationRef dst=CGImageDestinationCreateWithURL((__bridge CFURLRef)jpg,CFSTR("public.jpeg"),1,NULL);
   if (!dst) return 5;
   CGImageDestinationAddImage(dst,im,(__bridge CFDictionaryRef)@{(__bridge NSString *)kCGImageDestinationLossyCompressionQuality:@0.91});
   if (!CGImageDestinationFinalize(dst)) return 5;
   CFRelease(dst);
   NSMutableArray *words=[NSMutableArray array];
   {
    VNRecognizeTextRequest *req=[VNRecognizeTextRequest new];
    req.recognitionLevel=VNRequestTextRecognitionLevelFast;
    req.usesCPUOnly=YES;
    req.usesLanguageCorrection=NO;
    VNImageRequestHandler *h=[[VNImageRequestHandler alloc] initWithCGImage:im options:@{}];
    if (![h performRequests:@[req] error:&err]) return 6;
    for(VNRecognizedTextObservation *ob in req.results) {
     VNRecognizedText *txt=[ob topCandidates:1].firstObject;
     if (txt) [words addObject:txt.string];
    }
   }
   CGImageRelease(im);
   NSData *d=[NSJSONSerialization dataWithJSONObject:@{@"requested":n,@"actual":@(CMTimeGetSeconds(actual)),@"file":fname,@"ocr":words} options:0 error:NULL];
   fwrite(d.bytes,1,d.length,stdout);puts("");fflush(stdout);
  }
 }
 return 0;
}
