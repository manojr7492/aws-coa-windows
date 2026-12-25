# PublishRulesRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**confirm_empty** | **bool** | Must be true to publish when no rule would be published: no Rule is ACTIVE, or every ACTIVE Rule is left out at compile (for example, each targets a class the ontology no longer has). Such a publish removes every rule currently applied to the namespace, including rules published before the Rules page existed; without the flag it is refused with a ValidationError whose &#x60;code&#x60; is &#x60;confirm_empty_required&#x60; and nothing is written. | [optional] 
**client_token** | **str** | Optional idempotency token for safe retries. | [optional] 

## Example

```python
from coa_control_plane_server.models.publish_rules_request_content import PublishRulesRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of PublishRulesRequestContent from a JSON string
publish_rules_request_content_instance = PublishRulesRequestContent.from_json(json)
# print the JSON string representation of the object
print(PublishRulesRequestContent.to_json())

# convert the object into a dict
publish_rules_request_content_dict = publish_rules_request_content_instance.to_dict()
# create an instance of PublishRulesRequestContent from a dict
publish_rules_request_content_from_dict = PublishRulesRequestContent.from_dict(publish_rules_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


