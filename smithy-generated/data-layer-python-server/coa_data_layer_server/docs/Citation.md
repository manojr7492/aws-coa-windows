# Citation

One citation in the answer, referenced in `synthesizedAnswer` as `[^<sourceType>:<n>]`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**source_type** | [**CitationSourceType**](CitationSourceType.md) |  | 
**source_id** | **str** | Identifier of the cited item, for example &#x60;sql:1&#x60;, a chunk ID or &#x60;sq2&#x60;. | 

## Example

```python
from coa_data_layer_server.models.citation import Citation

# TODO update the JSON string below
json = "{}"
# create an instance of Citation from a JSON string
citation_instance = Citation.from_json(json)
# print the JSON string representation of the object
print(Citation.to_json())

# convert the object into a dict
citation_dict = citation_instance.to_dict()
# create an instance of Citation from a dict
citation_from_dict = Citation.from_dict(citation_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


