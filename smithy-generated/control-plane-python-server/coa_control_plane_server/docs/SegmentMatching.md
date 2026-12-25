# SegmentMatching

The words a question uses for a segment; the Tier 1 matcher reads them for SQL and graph segments alike.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**triggers** | **List[str]** | Phrases that introduce the segment&#39;s value (\&quot;bought\&quot;, \&quot;fans of\&quot;). | [optional] 
**synonyms** | **List[str]** | Other names for the segment itself. | [optional] 

## Example

```python
from coa_control_plane_server.models.segment_matching import SegmentMatching

# TODO update the JSON string below
json = "{}"
# create an instance of SegmentMatching from a JSON string
segment_matching_instance = SegmentMatching.from_json(json)
# print the JSON string representation of the object
print(SegmentMatching.to_json())

# convert the object into a dict
segment_matching_dict = segment_matching_instance.to_dict()
# create an instance of SegmentMatching from a dict
segment_matching_from_dict = SegmentMatching.from_dict(segment_matching_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


